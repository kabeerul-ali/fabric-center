import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  const payload = {
    success: databaseConnected,
    status: databaseConnected ? "ok" : "degraded",
    service: "Fabric Center API",
    database: databaseConnected ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime())
  };

  return res.status(databaseConnected ? 200 : 503).json(payload);
});

export default router;
