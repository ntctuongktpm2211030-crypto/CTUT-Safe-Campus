// src/routes/alerts.js
import express from "express";
import Alert from "../models/Alert.js";

const router = express.Router();

// Lấy danh sách cảnh báo
router.get("/", async (req, res) => {
  try {
    const list = await Alert.find().sort({ createdAt: -1 });

    // nếu chưa có trong DB → vẫn trả về rỗng, FE sẽ tự fill mẫu
    return res.json({ ok: true, data: list });
  } catch (err) {
    console.error("GET /alerts error:", err);
    return res.status(500).json({ ok: false, message: "Lỗi server" });
  }
});

// Thêm cảnh báo (để bạn test bằng Postman)
router.post("/", async (req, res) => {
  try {
    const { title, message, location, level } = req.body;
    if (!title || !message) {
      return res.status(400).json({ message: "Thiếu tiêu đề hoặc nội dung" });
    }
    const alert = await Alert.create({
      title,
      message,
      location: location || "",
      level: level || "trung bình",
    });
    return res.json({ message: "Đã tạo cảnh báo", data: alert });
  } catch (err) {
    console.error("POST /alerts error:", err);
    return res.status(500).json({ message: "Không tạo được cảnh báo" });
  }
});

export default router;
