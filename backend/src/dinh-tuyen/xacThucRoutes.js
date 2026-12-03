const express = require('express');
const router = express.Router();
const {
    dangKyDocGia,
    dangNhapDocGia,
    dangNhapNhanVien,
    layThongTinCaNhan
} = require('../dieu-khien/xacThucController');
const { xacThucToken } = require('../trung-gian/xacThucMiddleware');

router.post('/dang-ky', dangKyDocGia);
router.post('/dang-nhap', dangNhapDocGia);
router.post('/nhan-vien/dang-nhap', dangNhapNhanVien);
router.get('/toi', xacThucToken, layThongTinCaNhan);

module.exports = router;
