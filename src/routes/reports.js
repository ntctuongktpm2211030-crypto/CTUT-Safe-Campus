// src/routes/reports.js
import express from "express";
import Report from "../models/Report.js";
import { isValidReport } from "../utils/validators.js";

const router = express.Router();

/**
 * POST /api/reports
 * Gửi phản ánh ẩn danh
 */
router.post("/", async (req, res) => {
  const valid = isValidReport(req.body);
  if (!valid.ok) {
    return res.status(400).json({ message: valid.message });
  }

  try {
    const report = await Report.create({
      content: req.body.content,
      location: req.body.location || "",
      time: req.body.time || "",
    });
    return res.json({
      message: "Gửi phản ánh thành công",
      data: report,
    });
  } catch (err) {
    console.error("POST /reports error:", err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

/**
 * GET /api/reports
 * (tạm thời cho phép lấy hết để bạn test)
 */
router.get("/", async (req, res) => {
  try {
    const list = await Report.find().sort({ createdAt: -1 });
    return res.json({ data: list });
  } catch (err) {
    console.error("GET /reports error:", err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

/**
 * PATCH /api/reports/:id
 * Cập nhật trạng thái (để sau admin xem)
 */
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status = "processing" } = req.body;
    const ok = await Report.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!ok) return res.status(404).json({ message: "Không tìm thấy báo cáo" });
    return res.json({ message: "Cập nhật thành công", data: ok });
  } catch (err) {
    console.error("PATCH /reports/:id error:", err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

/**
 * DELETE /api/reports/:id
 * Xóa 1 phản ánh
 */
router.delete("/:id", async (req, res) => {
  try {
    const del = await Report.findByIdAndDelete(req.params.id);
    if (!del) return res.status(404).json({ message: "Không tìm thấy báo cáo" });
    return res.json({ message: "Đã xóa báo cáo" });
  } catch (err) {
    console.error("DELETE /reports/:id error:", err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

export default router;
