const express = require('express');
const router = express.Router();
const {
    layDanhSachNhaXuatBan,
    taoNhaXuatBan,
    capNhatNhaXuatBan,
    xoaNhaXuatBan
} = require('../dieu-khien/nhaXuatBanController');
const { xacThucToken, laNhanVien } = require('../trung-gian/xacThucMiddleware');

router.get('/', layDanhSachNhaXuatBan);
router.post('/', xacThucToken, laNhanVien, taoNhaXuatBan);
router.put('/:id', xacThucToken, laNhanVien, capNhatNhaXuatBan);
router.delete('/:id', xacThucToken, laNhanVien, xoaNhaXuatBan);

module.exports = router;
