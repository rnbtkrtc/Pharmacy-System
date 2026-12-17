import "dotenv/config";
import authRoutes from "./routes/authRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import campaignRoutes from "./routes/campaignRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import sidebarRoutes from "./routes/sidebarRoutes.js";
import pharmacyRoutes from "./routes/pharmacyRoutes.js";
import statRoutes from "./routes/statRoutes.js"
import express from "express";
import cors from "cors";

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/campaigns",campaignRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/sidebar",sidebarRoutes);
app.use("/api/pharmacy",pharmacyRoutes);
app.use("/api/stats",statRoutes)

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend 5000 portunda çalışıyor");
});