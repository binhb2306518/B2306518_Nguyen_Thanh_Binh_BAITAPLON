const express = require('express');
const router = express.Router();
const {
    dangKyMuonHangLoat,
    layLichSuMuonCuaToi,
    layTatCaPhieuMuon,
    duyetPhieuMuon,
    tuChoiPhieuMuon,
    huyPhieuMuon,
    giaHanPhieuMuon,
    xacNhanTraSach
} = require('../dieu-khien/muonSachController');
const { xacThucToken, laNhanVien, laDocGia } = require('../trung-gian/xacThucMiddleware');

router.post('/hang-loat', xacThucToken, laDocGia, dangKyMuonHangLoat);
router.get('/cua-toi', xacThucToken, laDocGia, layLichSuMuonCuaToi);
router.put('/:id/huy', xacThucToken, laDocGia, huyPhieuMuon);
router.put('/:id/gia-han', xacThucToken, laDocGia, giaHanPhieuMuon);

router.get('/', xacThucToken, laNhanVien, layTatCaPhieuMuon);
router.put('/:id/duyet', xacThucToken, laNhanVien, duyetPhieuMuon);
router.put('/:id/tu-choi', xacThucToken, laNhanVien, tuChoiPhieuMuon);
router.put('/:id/tra-sach', xacThucToken, laNhanVien, xacNhanTraSach);

module.exports = router;
