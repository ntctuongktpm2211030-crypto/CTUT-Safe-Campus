// src/models/Alert.js
import mongoose from "mongoose";

const AlertSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    location: { type: String, default: "" },
    level: {
      type: String,
      enum: ["cao", "trung bình", "thấp"],
      default: "trung bình",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Alert", AlertSchema);
