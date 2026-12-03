const express = require('express');
const router = express.Router();
const {
    layDanhSachSach,
    layChiTietSach,
    taoSach,
    capNhatSach,
    xoaSach
} = require('../dieu-khien/sachController');
const { xacThucToken, laNhanVien } = require('../trung-gian/xacThucMiddleware');

router.get('/', layDanhSachSach);
router.get('/:id', layChiTietSach);
router.post('/', xacThucToken, laNhanVien, taoSach);
router.put('/:id', xacThucToken, laNhanVien, capNhatSach);
router.delete('/:id', xacThucToken, laNhanVien, xoaSach);

module.exports = router;
