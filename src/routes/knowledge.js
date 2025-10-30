import express from "express";
import Knowledge from "../models/Knowledge.js";

const router = express.Router();

// GET cho FE (KienThucPage.jsx)
router.get("/", async (req, res) => {
  const list = await Knowledge.find().sort({ createdAt: -1 });
  res.json({ data: list });
});

// POST nhanh để bạn thêm bài viết (có thể chỉ dùng tạm)
router.post("/", async (req, res) => {
  const item = await Knowledge.create(req.body);
  res.json({ message: "Created", data: item });
});

export default router;
