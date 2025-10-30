import express from "express";
import Article from "../models/Article.js";

const router = express.Router();

// GET /api/news  (TinTucPage.jsx gọi)
router.get("/", async (req, res) => {
  try {
    let list = await Article.find().sort({
      publishedAt: -1,
      createdAt: -1
    });

    // nếu db trống → trả demo cho FE hiển thị
    if (!list.length) {
      list = [
        {
          _id: "demo1",
          title: "Chiến dịch CTUT nói KHÔNG với ma túy 2025",
          summary: "Tổ chức tại hội trường lớn, kèm phiên tư vấn riêng.",
          category: "Chiến dịch",
          image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg",
          publishedAt: new Date()
        },
        {
          _id: "demo2",
          title: "Cảnh báo: mời sử dụng bóng cười quanh cổng sau",
          summary: "Sinh viên cần cảnh giác và phản ánh ngay trên CTUT Safe Campus.",
          category: "Cảnh báo",
          publishedAt: new Date(Date.now() - 86400000)
        },
        {
          _id: "demo3",
          title: "Thông báo: Tập huấn phòng, chống ma túy cho tân sinh viên",
          summary: "Đối tượng: SV khóa mới, có điểm danh.",
          category: "Thông báo",
          publishedAt: new Date(Date.now() - 86400000 * 2)
        }
      ];
    }

    res.json({ data: list });
  } catch (err) {
    console.error("news error:", err);
    res.status(500).json({ message: "Không lấy được tin tức" });
  }
});

// (tùy chọn) thêm tin
router.post("/", async (req, res) => {
  const article = await Article.create({
    ...req.body,
    publishedAt: req.body.publishedAt || new Date()
  });
  res.json({ message: "Created", data: article });
});

export default router;
