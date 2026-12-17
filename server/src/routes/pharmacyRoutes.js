import express from "express";
import { verifyToken } from "../middleware/tokenVerifier.js";
import { getAcceptedPharmacies, getPendingPharmacies, getPharmacyByID, softDeletePharmacy, hardDeletePharmacy, acceptPharmacy } from "../controllers/pharmacyCont.js";

const router = express.Router();

router.get("/getaccepted",verifyToken, getAcceptedPharmacies);
router.get("/getpending",verifyToken, getPendingPharmacies);
router.get("/getbyid/:id",verifyToken, getPharmacyByID);
router.delete("/delete/:id",verifyToken, softDeletePharmacy);
router.delete("/harddelete/:id",verifyToken, hardDeletePharmacy);
router.patch("/accept/:id",verifyToken, acceptPharmacy);


export default router;