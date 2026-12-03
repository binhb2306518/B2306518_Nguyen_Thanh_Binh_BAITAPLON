const express = require('express');
const router = express.Router();
const { layThongKeTongQuan } = require('../dieu-khien/thongKeController');
const { xacThucToken, laNhanVien } = require('../trung-gian/xacThucMiddleware');

router.get('/tong-quan', xacThucToken, laNhanVien, layThongKeTongQuan);

module.exports = router;
