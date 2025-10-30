import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDB } from "./db/connection.js";

import authRoutes from "./routes/auth.js";
import reportRoutes from "./routes/reports.js";
import knowledgeRoutes from "./routes/knowledge.js";
import newsRoutes from "./routes/news.js";
import alertsRoutes from "./routes/alerts.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// middlewares
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/knowledge", knowledgeRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/alerts", alertsRoutes);

// start
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server listening at http://localhost:${PORT}`);
  });
});
