import express from "express";
import { verifyToken } from "../middleware/tokenVerifier.js";
import { getSidebarContent} from "../controllers/sidebarCont.js"

const router = express.Router();

router.get("/get",verifyToken , getSidebarContent);

export default router;