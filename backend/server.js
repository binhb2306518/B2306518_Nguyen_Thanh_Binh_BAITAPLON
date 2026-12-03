require('dotenv').config();
const express = require('express');
const cors = require('cors');
const ketNoiDB = require('./src/cau-hinh/ketNoiDB');
const { khoiDongCron } = require('./src/tac-vu-ngam/tuDongKiemTraCron');
const dinhTuyenTong = require('./src/dinh-tuyen');

const app = express();

// Middlewares co ban
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Route kiem tra trang thai server
app.get('/api/health', (req, res) => {
    res.json({
        thanhCong: true,
        thongBao: 'API Quan Ly Muon Sach dang hoat dong binh thuong.'
    });
});

// Dinh tuyen API chinh
app.use('/api', dinhTuyenTong);

// Xu ly loi 404
app.use((req, res) => {
    res.status(404).json({
        thanhCong: false,
        thongBao: 'Khong tim thay duong dan API.'
    });
});

const PORT = process.env.PORT || 5000;

const khoiDongServer = async () => {
    await ketNoiDB();
    khoiDongCron();
    app.listen(PORT, () => {
        console.log(`[Server] Dang chay tai http://localhost:${PORT}`);
    });
};

khoiDongServer();
