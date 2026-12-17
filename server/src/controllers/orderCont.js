import prisma from "../prisma/prisma.js"

export const getAllOrders = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }
        const orders = await prisma.order.findMany({
            include: {
                items: {
                    include: {
                        medicine: true
                    }
                },
                pharmacy: true
            }
        });
        return res.status(200).json(orders);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};


export const getOrdersOfId = async (req, res) => {
    try {
        const id = Number(req.userId);
        const orders = await prisma.order.findMany({
            where: {pharmacyId: id},
            include: {
                items: {
                    include: {
                        medicine: true
                    }
                },
                pharmacy: true
            }
        });
        return res.status(200).json(orders);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const addOrder = async (req, res) => {
    try {
        const {items} = req.body;
        const pharmacyId = req.user.id;

        if(!items || items.length == 0) {
            return res.status(400).json({ message: "Sipariş boş olamaz" });
        }

        const result = await prisma.$transaction(async (tx) => {
            let totalOrderPrice = 0;
            const orderItemsData = [];
            for(const item of items) {
                const medicine = await tx.medicine.findUnique({
                    where: {id: item.medicineId},
                    include: {
                        campaigns: {
                            include: {
                                campaign: true
                            }
                        }
                    }
                });

                if (!medicine || medicine.stock < item.quantity) {
                    throw new Error("Yeterince stok yok");
                }

                await tx.medicine.update({
                    where: { id: medicine.id },
                    data: { stock: { decrement: item.quantity }}});
                
                let medPrice = Number(medicine.price);


                const now = new Date();
                if (medicine.campaigns && medicine.campaigns.length > 0) {
                    medicine.campaigns.forEach(r => {
                        const camp = r.campaign;
                        const start = new Date(camp.startDate);
                        const end = new Date(camp.endDate);
                        start.setHours(0,0,0);
                        end.setHours(23,59,59,999);
                        if (now >= start && now <= end) {
                            medPrice = medPrice * (1 - camp.discountRate/100);
                        }
                    });
                }

                medPrice = ((medPrice*100)/100).toFixed(2);
                totalOrderPrice += item.quantity * medPrice;
                orderItemsData.push({
                    medicineId:medicine.id,
                    quantity:item.quantity,
                    unitPrice: medPrice
                });
            }

            const newOrder = await tx.order.create({
                data: {
                    pharmacyId,
                    items: {
                        create: orderItemsData
                    }
                },include: {items: true}
            });
            return newOrder;
        });
        return res.status(201).json(result);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};