import express from "express";
import { getCampaigns, addCampaign, removeCampaign} from "../controllers/campainCont.js";
import { verifyToken } from "../middleware/tokenVerifier.js";

const router = express.Router();

router.get("/getall",verifyToken, getCampaigns);
router.post("/add",verifyToken,addCampaign);
router.delete("/delete/:id",verifyToken,removeCampaign);

export default router;