const express = require('express');
const router = express.Router();
const {
    layDanhSachDocGia,
    capNhatHoSoDocGia,
    doiMatKhauDocGia,
    thayDoiTrangThaiDocGia
} = require('../dieu-khien/docGiaController');
const { xacThucToken, laNhanVien, laDocGia } = require('../trung-gian/xacThucMiddleware');

router.get('/', xacThucToken, laNhanVien, layDanhSachDocGia);
router.put('/ho-so', xacThucToken, laDocGia, capNhatHoSoDocGia);
router.put('/doi-mat-khau', xacThucToken, laDocGia, doiMatKhauDocGia);
router.put('/:id/trang-thai', xacThucToken, laNhanVien, thayDoiTrangThaiDocGia);

module.exports = router;
