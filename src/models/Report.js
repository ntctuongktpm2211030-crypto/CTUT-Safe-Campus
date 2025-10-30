// src/db/models/Report.js
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    content: { type: String, required: true, trim: true },
    location: { type: String, default: "" },
    time: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "processing", "done"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Report", reportSchema);
