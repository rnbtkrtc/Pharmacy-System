import express from "express";
import { verifyToken } from "../middleware/tokenVerifier.js";
import { getAllMedicine, addMedicine, updateMedicine, deleteMedicine } from "../controllers/medicineCont.js";

const router = express.Router();

router.get("/getall",verifyToken , getAllMedicine);
router.post("/add", verifyToken, addMedicine);
router.put("/update/:id",verifyToken,updateMedicine);
router.delete("/delete/:id",verifyToken,deleteMedicine);

export default router;