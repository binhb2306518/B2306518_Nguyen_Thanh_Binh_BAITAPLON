const express = require('express');
const router = express.Router();

router.use('/xac-thuc', require('./xacThucRoutes'));
router.use('/sach', require('./sachRoutes'));
router.use('/nha-xuat-ban', require('./nhaXuatBanRoutes'));
router.use('/doc-gia', require('./docGiaRoutes'));
router.use('/nhan-vien', require('./nhanVienRoutes'));
router.use('/muon-sach', require('./muonSachRoutes'));
router.use('/thong-ke', require('./thongKeRoutes'));

module.exports = router;
