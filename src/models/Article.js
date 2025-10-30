import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema(
  {
    title: String,
    summary: String,
    content: String,
    image: String,
    category: String,     // "Thông báo", "Cảnh báo", ...
    publishedAt: Date
  },
  { timestamps: true }
);

export default mongoose.model("Article", ArticleSchema);
