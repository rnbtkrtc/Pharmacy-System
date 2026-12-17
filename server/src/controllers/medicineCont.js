import prisma from "../prisma/prisma.js"

export const getAllMedicine = async (req, res) => {
    try {
        const medicines = await prisma.medicine.findMany({
            where: {isDeleted: false },
            include: {
                campaigns: {
                    include: {
                        campaign: true
                    }
                }
            }
        });
        return res.status(200).json(medicines);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const addMedicine = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const {name, price, stock} = req.body;
        const parsedPrice = parseFloat(price);
        const parsedStock = parseInt(stock);

        if(isNaN(parsedPrice) || isNaN(parsedStock) || parsedPrice < 0 || parsedStock < 0 
        || !Number.isInteger(parsedStock)) return res.status(400).json({ message: "Stok veya fiyat geçersiz."});

        const existingMedicine = await prisma.medicine.findFirst({
            where: {name, isDeleted: false}
        });
        if (existingMedicine) {
            return res.status(400).json({ message: "Bu isimde bir ilaç zaten var" });
        }
        const newMedicine = await prisma.medicine.create({
            data: {
                name: name,
                price:parsedPrice,
                stock: parsedStock,
                isDeleted: false
            }
        });

        return res.status(201).json({ message: "İlaç eklendi", medicine: newMedicine });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const updateMedicine = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const {name, price, stock} = req.body;
        const parsedPrice = parseFloat(price);
        const parsedStock = parseInt(stock);
        const id = Number(req.params.id);

        if(isNaN(parsedPrice) || isNaN(parsedStock) || parsedPrice < 0 || parsedStock < 0 
        || !Number.isInteger(parsedStock)) return res.status(400).json({ message: "Stok veya fiyat geçersiz."});


        const sameNameMedicine = await prisma.medicine.findFirst({
            where: {name, isDeleted: false, NOT: {id: id}}
        });
        if(sameNameMedicine) return res.status(400).json({ message: "Bu isimde bir ilaç zaten var."})

        const existingMedicine = await prisma.medicine.findUnique({
            where: {id}
        });
        if (existingMedicine) {
           const updatedMedicine = await prisma.medicine.update({
            where: {id},
            data:{name: name, price: parsedPrice, stock: parsedStock}
           });
            return res.status(200).json({ message: "İlaç güncellendi", medicine: updatedMedicine});
        }
        return res.status(400).json({ message: "Bu id'ye sahip bir ilaç yok, id: "+ id});
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};


export const deleteMedicine= async (req,res) => {
        try {
        if(req.role != "admin") return res.status(403).json({ message: "Yetkisiz işlem"});
        const id = Number(req.params.id);
        const toDelete = await prisma.medicine.findUnique({
            where: { id: id }
        });
        if(!toDelete) return res.status(404).json({ message: "Bu id'ye sahip bir ilaç yok."});
        const deletedMedicine = await prisma.medicine.update({
            where: {id: id},
            data: {isDeleted: true}
        });
        return res.status(200).json({ message: "İlaç silindi", medicine: deletedMedicine });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}


