import prisma from "../prisma/prisma.js"

export const getImportantStats = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem" });
        }

        const now = new Date();

        const [userCount, medicinesCount, activeCampaigns, mostOrderedMedicine, allOrderItems] = await Promise.all([
            prisma.user.count({where:{isDeleted: false}}),
            prisma.medicine.count({where:{isDeleted: false}}),
            prisma.campaign.count({
                where: {
                    startDate: {lte:now},
                    endDate: {gte:now}
                }
            }),
            prisma.orderItem.groupBy({
                by: ["medicineId"],
                _sum: {quantity: true },
                orderBy: {_sum: { quantity: "desc" } },
                take: 1,
            }),
            prisma.orderItem.findMany({
                select: {
                    unitPrice: true,
                    quantity: true
                }
            })
        ]);

        const userWithMostOrders = await prisma.user.findFirst({
            where: {isDeleted: false },
            orderBy: {orders: {_count: "desc"} },
            select: {pharmacyName: true, pharmacistName: true}
        });

        const totalRevenue = allOrderItems.reduce((sum,item) => {
            return sum + (Number(item.unitPrice) * item.quantity);
        }, 0);

        const stats = {
            totalPharmacies: userCount,
            totalMedicines: medicinesCount,
            activeCampaigns: activeCampaigns,
            mostActivePharmacy: userWithMostOrders ? {
                    name: userWithMostOrders.pharmacyName} : null,
            mostSoldMedicine: mostOrderedMedicine[0] ? await prisma.medicine.findUnique({
                    where: { id: mostOrderedMedicine[0].medicineId },
                    select: {name: true }}) : null,
            totalRev: totalRevenue
        };

        return res.status(200).json(stats);

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Beklenmedik Hata" });
    }
};