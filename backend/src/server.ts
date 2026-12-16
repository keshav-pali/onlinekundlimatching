import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db";
import astroRoutes from "./routes/astroRoutes";
import aiRoutes from "./routes/aiRoutes";
import cmsRoutes from "./routes/cmsRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const ASTRO_ENGINE_URL = process.env.ASTRO_ENGINE_URL || "http://127.0.0.1:8000";

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "OnlineKundliMatching API Gateway",
    port: Number(PORT),
    astroEngine: ASTRO_ENGINE_URL,
    mongodbConnected: mongoose.connection.readyState === 1,
  });
});

app.use("/api", astroRoutes);
app.use("/api", aiRoutes);
app.use("/api", cmsRoutes);

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Express API Gateway running on http://localhost:${PORT}`);
  });
}

startServer();
