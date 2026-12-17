import express from "express";
import { verifyToken } from "../middleware/tokenVerifier.js";
import { getImportantStats} from "../controllers/statsCont.js"

const router = express.Router();

router.get("/get",verifyToken , getImportantStats);

export default router;