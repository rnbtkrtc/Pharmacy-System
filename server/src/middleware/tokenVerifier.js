import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const verifyToken = (req, res, next) => {
    const token = req.headers['auth'];
    if (!token) {
        return res.status(401).json({ message: "Token yok" });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        req.userId = verified.id;
        req.userName = verified.name;
        req.role = verified.role;
        next();
    } catch (error) {
        res.status(403).json({ message: "Geçersiz token" });
    }
};