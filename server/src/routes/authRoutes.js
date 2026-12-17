import express from "express";
import { login, registerRequest } from "../controllers/authCont.js";

const router = express.Router();

router.post("/register", registerRequest);
router.post("/login", login);

export default router;