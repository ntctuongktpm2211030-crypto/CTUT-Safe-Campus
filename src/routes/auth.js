import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendPasswordMail } from "../utils/mailer.js";

const router = express.Router();

// Đăng ký sinh viên (FE gọi từ Home.jsx)
router.post("/register-student", async (req, res) => {
  try {
    const { fullName, email } = req.body;
    if (!fullName || !email) {
      return res.status(400).json({ message: "Thiếu họ tên hoặc email" });
    }

    // check trùng
    const existed = await User.findOne({ email });
    if (existed) {
      return res.status(400).json({ message: "Email này đã đăng ký rồi" });
    }

    // mật khẩu mặc định
    const plainPass = "ctut@123";
    const passwordHash = await bcrypt.hash(plainPass, 10);

    const user = await User.create({
      fullName,
      email,
      passwordHash,
      role: "student"
    });

    // gửi mail
    try {
      await sendPasswordMail(email, plainPass);
    } catch (err) {
      console.warn("Không gửi được email:", err.message);
    }

    return res.json({
      message: "Đăng ký thành công. Kiểm tra email để nhận mật khẩu.",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email
      }
    });
  } catch (err) {
    console.error("register-student error:", err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

// Đăng nhập (LoginPage.jsx gọi vào đây)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const u = await User.findOne({ email });
    if (!u) return res.status(400).json({ message: "Sai email hoặc mật khẩu" });

    const ok = await bcrypt.compare(password, u.passwordHash);
    if (!ok) return res.status(400).json({ message: "Sai email hoặc mật khẩu" });

    const token = jwt.sign(
      { id: u._id, email: u.email, role: u.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "2h" }
    );

    return res.json({
      message: "Đăng nhập thành công",
      token,
      user: {
        id: u._id,
        fullName: u.fullName,
        email: u.email,
        role: u.role
      }
    });
  } catch (err) {
    console.error("login error:", err);
    return res.status(500).json({ message: "Lỗi server" });
  }
});

export default router;
