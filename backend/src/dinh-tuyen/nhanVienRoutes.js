const express = require('express');
const router = express.Router();
const {
    layDanhSachNhanVien,
    taoNhanVien,
    capNhatNhanVien,
    xoaNhanVien,
    capNhatHoSoCaNhan,
    doiMatKhauNhanVien
} = require('../dieu-khien/nhanVienController');
const { xacThucToken, laNhanVien, laAdmin } = require('../trung-gian/xacThucMiddleware');

// Route danh cho ca ThuThu va Admin tu cap nhat ho so & doi mat khau
router.put('/ho-so-ca-nhan', xacThucToken, laNhanVien, capNhatHoSoCaNhan);
router.put('/doi-mat-khau', xacThucToken, laNhanVien, doiMatKhauNhanVien);

router.use(xacThucToken, laAdmin);

router.get('/', layDanhSachNhanVien);
router.post('/', taoNhanVien);
router.put('/:id', capNhatNhanVien);
router.delete('/:id', xoaNhanVien);

module.exports = router;
