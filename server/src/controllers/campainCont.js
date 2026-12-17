import prisma from "../prisma/prisma.js"

export const getCampaigns = async (req,res) => {
    try {
        const campaigns = await prisma.campaign.findMany({
            include: {
                 medicines: {
                    include: {
                    medicine: true}}
            }
        });
        return res.status(200).json(campaigns);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}


export const addCampaign = async (req, res) => {
    try {
        if (req.role != "admin") return res.status(403).json({ message: "Yetkisiz işlem" });
        const {title, discountRate, selectedMedicineIds, startDate, endDate } = req.body;

        const newCampaign = await prisma.campaign.create({
            data: {
                title:title,
                discountRate: parseFloat(discountRate),
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                medicines: {
                    create: selectedMedicineIds.map(id => ({
                    medicine: {
                        connect: {id:parseInt(id)}
                    }
            }))
                }
            },
            include: { medicines: { include: { medicine: true}}}
        });
        return res.status(201).json({ message: "Kampanya başarıyla eklendi", campaign: newCampaign });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}

export const removeCampaign = async (req,res) => {
        try {

        if(req.role != "admin") return res.status(403).json({ message: "Yetkisiz işlem"});
        const id =  Number(req.params.id);
        const toDelete = await prisma.campaign.findUnique({
            where: { id: id }
        });
        if(!toDelete) return res.status(404).json({ message: "Bu id'ye sahip bir kampanya yok."});
        const deletedCampaing = await prisma.campaign.delete({
            where: { id: id }
        });
        return res.status(200).json({ message: "Kampanya başarılı bir şekilde silindi", campaign: deletedCampaing });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
}



