import express from "express";
import { verifyToken } from "../middleware/tokenVerifier.js";
import { getAllOrders, addOrder, getOrdersOfId } from "../controllers/orderCont.js";

const router = express.Router();

router.get("/getall",verifyToken , getAllOrders);
router.get("/getusers",verifyToken , getOrdersOfId);
router.post("/add", verifyToken, addOrder)

export default router;