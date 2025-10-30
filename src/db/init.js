import { db } from './connection.js';


db.exec(`
CREATE TABLE IF NOT EXISTS knowledge (
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT NOT NULL,
category TEXT,
summary TEXT,
tags TEXT
);


CREATE TABLE IF NOT EXISTS alerts (
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT NOT NULL,
message TEXT NOT NULL,
level TEXT CHECK(level IN ('thấp','trung bình','cao')) DEFAULT 'thấp',
location TEXT,
createdAt TEXT DEFAULT (datetime('now'))
);


CREATE TABLE IF NOT EXISTS reports (
id INTEGER PRIMARY KEY AUTOINCREMENT,
content TEXT NOT NULL,
location TEXT,
time TEXT,
createdAt TEXT DEFAULT (datetime('now'))
);
`);


// Seed dữ liệu cơ bản nếu trống
const count = db.prepare('SELECT COUNT(*) as c FROM knowledge').get().c;
if (count === 0) {
const insert = db.prepare('INSERT INTO knowledge (title, category, summary, tags) VALUES (?, ?, ?, ?)');
insert.run('Tác hại của ma túy', 'Cơ bản', 'Ảnh hưởng đến sức khỏe thể chất và tinh thần; nguy cơ nghiện; hệ lụy xã hội.', JSON.stringify(['suc_khoe','xa_hoi']));
insert.run('Cách nhận diện hành vi nghi vấn', 'Nhận diện', 'Lảng vảng, trao đổi đồ nhỏ bất thường, tụ tập nơi kín, mùi lạ, vật dụng khả nghi...', JSON.stringify(['nhan_dien','an_toan']));
}


const aCount = db.prepare('SELECT COUNT(*) as c FROM alerts').get().c;
if (aCount === 0) {
const ins = db.prepare('INSERT INTO alerts (title, message, level, location) VALUES (?,?,?,?)');
ins.run('Lưu ý khu vực cổng sau', 'Ghi nhận tụ tập bất thường vào giờ tối. Hạn chế đi một mình.', 'trung bình', 'Cổng sau');
}