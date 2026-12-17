import prisma from "../prisma/prisma.js"
import { UserStatus } from "@prisma/client";

export const getPendingPharmacies = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const pharmacies = await prisma.user.findMany({
            where: {status: UserStatus.PENDING }
        });
        return res.status(200).json(pharmacies);
    } catch (error) {
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const getAcceptedPharmacies = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const pharmacies = await prisma.user.findMany({
            where: {status: UserStatus.APPROVED ,isDeleted: false}
        });
        return res.status(200).json(pharmacies);
    } catch (error) {
        console.error("er", error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const getPharmacyByID = async (req, res) => {
    try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const {id} = req.params;
        const pharmacies = await prisma.user.findUnique({
            where: {id: id}
        });
        return res.status(200).json(pharmacies);
    } catch (error) {
        console.error("er", error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const softDeletePharmacy = async (req, res) => {
        try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const id = Number(req.params.id);
        const pharmacies = await prisma.user.findUnique({
            where: {id: id}
        });
        if(!pharmacies) return res.status(404).json({ message: "Bu id'ye sahip bir eczane yok"});
        await prisma.user.update({
        where:{ 
            id: id 
        },
        data:{ 
            isDeleted: true 
        }
    });

        return res.status(200).json({ message: "Hesap silindi"});
    } catch (error) {
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}

export const hardDeletePharmacy = async (req, res) => { // Sadece pending durumunda reddedilen eczaneler için kullanılmalı
        try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const id = Number(req.params.id);
        const pharmacies = await prisma.user.findUnique({
            where: {id: id}
        });
        if(!pharmacies) return res.status(404).json({ message: "Bu id'ye sahip bir eczane yok"});
        await prisma.user.delete({
            where: {id: id}
        })
        return res.status(200).json({ message: "Hesap silindi"});
    } catch (error) {
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}

export const acceptPharmacy = async (req, res) => {
        try {
        if (req.role != "admin") {
            return res.status(403).json({ message: "Yetkisiz işlem"});
        }

        const id = Number(req.params.id);
        const pharmacies = await prisma.user.findUnique({
            where: {id: id}
        });
        if(!pharmacies) return res.status(404).json({ message: "Bu id'ye sahip bir eczane yok"});
        await prisma.user.update({
            where:{ 
                id: id 
            },
            data:{ 
                status: UserStatus.APPROVED 
        }});
        return res.status(200).json({ message: "Hesap onaylandı"});
    } catch (error) {
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}