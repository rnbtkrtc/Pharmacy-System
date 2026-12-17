import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prisma/prisma.js"

import dotenv from "dotenv";
dotenv.config();


export const login = async (req,res) => {
    try {
        const {email, password} = req.body;
        const user = await prisma.user.findFirst({ where: { email: email }});

        //console.log(process.env.ADMIN_USERNAME + "  " + process.env.ADMIN_PASSWORD);
        if(email == process.env.ADMIN_USERNAME && password == process.env.ADMIN_PASSWORD){ //admin ise burada
            const payload = {id: -1, name: "Yönetici",role: "admin"}
            const token = jwt.sign(
                payload, 
                process.env.JWT_SECRET, 
                { expiresIn: "24h" });
            return res.json({ message: "Başarılı giriş", token: token});
        }
        else{
            if(!user) return res.status(404).json({message:"Şifre veya mail yanlış"});
            if(user.status == "PENDING") res.status(403).json({message:"Bu hesap henüz yönetici tarafından onaylanmadı."});
            if(!await bcrypt.compare(password, user.passwordHash)) return res.status(404).json({message:"Şifre veya mail yanlış"}); // Bu mailin kullanıldığı bilgisi şifre deneyen tarafın eline geçmesin diye mail ile aynı hatayı döndürüyorum
            const payload = {id: user.id, name: user.pharmacyName,role: "pharmacy"}
            const token = jwt.sign(
                payload, 
                process.env.JWT_SECRET, 
                { expiresIn: "24h" });
            return res.status(200).json({ message: "Başarılı giriş", token: token});
        }
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};

export const registerRequest = async (req, res) => {
    try {
        const { email, password, pharmacyName, pharmacistName, address, phone, GLN } = req.body;
        const conflictUser = await prisma.user.findFirst({
            where: { email: email, isDeleted: false}
        });
        
        if (conflictUser) {
            return res.status(409).json({ message: "Bu mail ile kayıt olan bir hesap zaten var" });
        }

        const conflictUser2 = await prisma.user.findFirst({
            where: {GLN: GLN, isDeleted: false}
        });

        if(conflictUser2){
            return res.status(409).json({ message: "Bu GLN ile kayıt olan bir hesap zaten var" });
        }

        const hashedPassword = await bcrypt.hash(password, 15);
        const newUser = await prisma.user.create({
            data: {
                email,
                passwordHash: hashedPassword,
                pharmacyName,
                pharmacistName,
                address,
                phone,
                GLN,
                isDeleted: false
            }
        });

        return res.status(201).json({ 
            message: "Kayıt başvurusu başarılı bir şekilde oluşturuldu",
            userId: newUser.id 
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message:"Beklenmedik Hata"});
    }
};