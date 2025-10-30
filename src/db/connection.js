// src/db/connection.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("❌ MONGO_URI không có trong .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      dbName: "ctut_safe_campus", // để tên db rõ ràng
    });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connect error:", err.message);
    process.exit(1);
  }
}
