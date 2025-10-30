import nodemailer from "nodemailer";

export function getTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function sendPasswordMail(to, password) {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to,
    subject: "Tài khoản CTUT Safe Campus",
    html: `
      <p>Chào bạn 👋</p>
      <p>Bạn đã đăng ký thành công tài khoản <b>CTUT Safe Campus</b>.</p>
      <p>Mật khẩu mặc định của bạn là: <b>${password}</b></p>
      <p>Vui lòng đăng nhập và đổi mật khẩu sau khi vào hệ thống.</p>
      <p>Trân trọng.</p>
    `
  });
}
