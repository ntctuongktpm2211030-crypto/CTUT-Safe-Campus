// src/utils/validators.js
export const isValidReport = (data = {}) => {
  if (!data.content || data.content.trim().length < 5) {
    return { ok: false, message: "Nội dung phản ánh quá ngắn (≥ 5 ký tự)." };
  }

  if (data.location && data.location.length > 200) {
    return { ok: false, message: "Tên khu vực quá dài." };
  }

  if (data.time && data.time.length > 100) {
    return { ok: false, message: "Thời gian không hợp lệ." };
  }

  return { ok: true };
};
