import mongoose from "mongoose";

const KnowledgeSchema = new mongoose.Schema(
  {
    title: String,
    category: String,
    summary: String,
    videoUrl: String,
    tags: [String]
  },
  { timestamps: true }
);

export default mongoose.model("Knowledge", KnowledgeSchema);
