const TheoDoiMuonSach = require('../mo-hinh/TheoDoiMuonSach');
const Sach = require('../mo-hinh/Sach');
const DocGia = require('../mo-hinh/DocGia');
const { layQuyDinhDocGia, QUY_DINH_CHUNG } = require('../cau-hinh/quyDinhThuVien');
const { dauNgay, congNgay, tinhSoNgayTre } = require('../tien-ich/xuLyNgayThang');

/**
 * POST /api/muon-sach/hang-loat
 * Doc gia dang ky muon nhieu sach tu Tui sach.
 */
const dangKyMuonHangLoat = async (req, res) => {
    try {
        const { danhSachSach } = req.body; // [{ maSach, ngayMuon }]
        if (!Array.isArray(danhSachSach) || danhSachSach.length === 0) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Vui long chon it nhat 1 cuon sach de muon.'
            });
        }

        const docGia = await DocGia.findById(req.nguoiDung.id);
        if (!docGia || docGia.trangThaiTaiKhoan !== 'HoatDong') {
            return res.status(403).json({
                thanhCong: false,
                thongBao: 'Tai khoan cua ban dang bi khoa, khong the dang ky muon sach.'
            });
        }

        // Kiem tra doc gia co phieu qua han nao khong
        const coPhieuQuaHan = await TheoDoiMuonSach.exists({
            maDocGia: docGia._id,
            trangThai: 'QuaHan'
        });
        if (coPhieuQuaHan) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Ban dang co sach qua han chua tra. Vui long tra sach truoc khi muon tiep.'
            });
        }

        const quyDinh = layQuyDinhDocGia(docGia.loaiDocGia);

        // Kiem tra tong so sach dang giu (ChoDuyet + DangMuon)
        const phieuDangGiu = await TheoDoiMuonSach.find({
            maDocGia: docGia._id,
            trangThai: { $in: ['ChoDuyet', 'DangMuon'] }
        });

        if (phieuDangGiu.length + danhSachSach.length > quyDinh.soSachToiDa) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: `Hang ${docGia.loaiDocGia} chi duoc giu toi da ${quyDinh.soSachToiDa} cuon. Ban dang giu ${phieuDangGiu.length} cuon.`
            });
        }

        const homNay = dauNgay(new Date());
        const ngayDatToiDa = congNgay(homNay, quyDinh.soNgayDatTruocToiDa);
        const sachDangGiuIds = new Set(phieuDangGiu.map((p) => String(p.maSach)));
        const sachTrongYeuCauIds = new Set();
        const danhSachPhieuTao = [];

        for (const muc of danhSachSach) {
            const { maSach, ngayMuon } = muc;
            if (!maSach || !ngayMuon) {
                return res.status(400).json({
                    thanhCong: false,
                    thongBao: 'Thieu maSach hoac ngayMuon trong danh sach.'
                });
            }

            if (sachTrongYeuCauIds.has(String(maSach))) {
                return res.status(400).json({
                    thanhCong: false,
                    thongBao: 'Danh sach muon co chua sach bi trung lap.'
                });
            }
            sachTrongYeuCauIds.add(String(maSach));

            if (sachDangGiuIds.has(String(maSach))) {
                return res.status(400).json({
                    thanhCong: false,
                    thongBao: 'Ban da co phieu cho duyet hoac dang muon cuon sach nay.'
                });
            }

            const ngayMuonChuan = dauNgay(ngayMuon);
            if (isNaN(ngayMuonChuan.getTime()) || ngayMuonChuan < homNay || ngayMuonChuan > ngayDatToiDa) {
                return res.status(400).json({
                    thanhCong: false,
                    thongBao: `Ngay muon phai tu hom nay den toi da ${quyDinh.soNgayDatTruocToiDa} ngay toi.`
                });
            }

            const sach = await Sach.findById(maSach);
            if (!sach || sach.soQuyen <= 0) {
                return res.status(400).json({
                    thanhCong: false,
                    thongBao: `Sach "${sach ? sach.tenSach : maSach}" hien da het trong kho.`
                });
            }

            danhSachPhieuTao.push({
                maDocGia: docGia._id,
                maSach: sach._id,
                ngayMuon: ngayMuonChuan,
                hanTra: congNgay(ngayMuonChuan, quyDinh.soNgayMuonMacDinh),
                trangThai: 'ChoDuyet'
            });
        }

        const ketQua = await TheoDoiMuonSach.insertMany(danhSachPhieuTao);
        return res.status(201).json({
            thanhCong: true,
            thongBao: `Dang ky muon thanh cong ${ketQua.length} cuon sach.`,
            duLieu: ketQua
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * GET /api/muon-sach/cua-toi
 * Doc gia xem lich su muon tra cua ban than.
 */
const layLichSuMuonCuaToi = async (req, res) => {
    try {
        const danhSach = await TheoDoiMuonSach.find({ maDocGia: req.nguoiDung.id })
            .populate('maSach', 'maSach tenSach hinhAnh donGia nguonGoc_TacGia')
            .populate('msnv', 'msnv hoTenNV')
            .sort({ createdAt: -1 });
        return res.json({ thanhCong: true, duLieu: danhSach });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * GET /api/muon-sach
 * Nhan vien xem tat ca phieu muon (co loc theo trangThai, tuKhoa).
 */
const layTatCaPhieuMuon = async (req, res) => {
    try {
        const { trangThai } = req.query;
        const boLoc = {};
        if (trangThai) boLoc.trangThai = trangThai;

        const danhSach = await TheoDoiMuonSach.find(boLoc)
            .populate('maDocGia', 'maDocGia hoLot ten dienThoai loaiDocGia diemUyTin')
            .populate('maSach', 'maSach tenSach donGia soQuyen hinhAnh')
            .populate('msnv', 'msnv hoTenNV')
            .sort({ createdAt: -1 });

        return res.json({ thanhCong: true, duLieu: danhSach });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * PUT /api/muon-sach/:id/duyet
 * Nhan vien duyet phieu muon (xu ly Race Condition voi findOneAndUpdate).
 */
const duyetPhieuMuon = async (req, res) => {
    try {
        const phieu = await TheoDoiMuonSach.findById(req.params.id);
        if (!phieu || phieu.trangThai !== 'ChoDuyet') {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Phieu muon khong ton tai hoac khong o trang thai ChoDuyet.'
            });
        }

        // Tru kho nguyen tu (Atomic) de tranh Race Condition khi nhieu thu thu duyet cung luc
        const sachCapNhat = await Sach.findOneAndUpdate(
            { _id: phieu.maSach, soQuyen: { $gt: 0 } },
            { $inc: { soQuyen: -1 } },
            { new: true }
        );

        if (!sachCapNhat) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Sach da het trong kho tai thoi diem duyet.'
            });
        }

        phieu.trangThai = 'DangMuon';
        phieu.msnv = req.nguoiDung.id;
        await phieu.save();

        return res.json({
            thanhCong: true,
            thongBao: 'Duyet phieu muon thanh cong.',
            duLieu: phieu
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * PUT /api/muon-sach/:id/tu-choi
 * Nhan vien tu choi phieu cho duyet.
 */
const tuChoiPhieuMuon = async (req, res) => {
    try {
        const phieu = await TheoDoiMuonSach.findById(req.params.id);
        if (!phieu || phieu.trangThai !== 'ChoDuyet') {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Chi co the tu choi phieu dang ChoDuyet.'
            });
        }

        phieu.trangThai = 'TuChoi';
        phieu.msnv = req.nguoiDung.id;
        await phieu.save();

        return res.json({ thanhCong: true, thongBao: 'Da tu choi phieu muon.', duLieu: phieu });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * PUT /api/muon-sach/:id/huy
 * Doc gia tu huy phieu ChoDuyet (bi tru 5 diem uy tin).
 */
const huyPhieuMuon = async (req, res) => {
    try {
        const phieu = await TheoDoiMuonSach.findOne({
            _id: req.params.id,
            maDocGia: req.nguoiDung.id
        });
        if (!phieu || phieu.trangThai !== 'ChoDuyet') {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Chi co the huy phieu dang o trang thai ChoDuyet.'
            });
        }

        phieu.trangThai = 'DaHuy';
        await phieu.save();

        await DocGia.findByIdAndUpdate(req.nguoiDung.id, {
            $inc: { diemUyTin: -QUY_DINH_CHUNG.diemTruHuyPhieu }
        });

        return res.json({ thanhCong: true, thongBao: 'Da huy phieu muon.', duLieu: phieu });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * PUT /api/muon-sach/:id/gia-han
 * Doc gia tu gia han online khi chua qua han va chua vuot so lan gia han.
 */
const giaHanPhieuMuon = async (req, res) => {
    try {
        const phieu = await TheoDoiMuonSach.findOne({
            _id: req.params.id,
            maDocGia: req.nguoiDung.id
        });
        if (!phieu || phieu.trangThai !== 'DangMuon') {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Chi co the gia han phieu dang muon.'
            });
        }

        const homNay = dauNgay(new Date());
        if (homNay > dauNgay(phieu.hanTra)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Phieu da qua han, khong the gia han online.'
            });
        }

        const docGia = await DocGia.findById(req.nguoiDung.id);
        const quyDinh = layQuyDinhDocGia(docGia.loaiDocGia);

        if (phieu.soLanGiaHan >= quyDinh.soLanGiaHanToiDa) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: `Ban da dung het ${quyDinh.soLanGiaHanToiDa} lan gia han cho phieu nay.`
            });
        }

        phieu.hanTra = congNgay(phieu.hanTra, quyDinh.soNgayGiaHan);
        phieu.soLanGiaHan += 1;
        await phieu.save();

        return res.json({
            thanhCong: true,
            thongBao: `Gia han thanh cong them ${quyDinh.soNgayGiaHan} ngay.`,
            duLieu: phieu
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * PUT /api/muon-sach/:id/tra-sach
 * Nhan vien xac nhan tra sach, tinh tien phat, cap nhat kho, diem uy tin va mo khoa the.
 */
const xacNhanTraSach = async (req, res) => {
    try {
        const { tinhTrangTra = 'NguyenVen' } = req.body;
        if (!['NguyenVen', 'HuHongNhe', 'HuHongNang_Mat'].includes(tinhTrangTra)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Tinh trang tra khong hop le.'
            });
        }

        const phieu = await TheoDoiMuonSach.findById(req.params.id);
        if (!phieu || !['DangMuon', 'QuaHan'].includes(phieu.trangThai)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Phieu khong o trang thai DangMuon hoac QuaHan.'
            });
        }

        const [docGia, sach] = await Promise.all([
            DocGia.findById(phieu.maDocGia),
            Sach.findById(phieu.maSach)
        ]);

        const quyDinh = layQuyDinhDocGia(docGia.loaiDocGia);
        const homNay = new Date();
        const soNgayTreThucTe = tinhSoNgayTre(phieu.hanTra, homNay);
        const soNgayTinhPhat = Math.max(0, soNgayTreThucTe - quyDinh.soNgayMienPhat);
        const tienPhatTre = soNgayTinhPhat * quyDinh.phiPhatMoiNgay;

        let tienPhatHuHong = 0;
        if (tinhTrangTra === 'HuHongNhe') {
            tienPhatHuHong = Math.round(sach.donGia * QUY_DINH_CHUNG.tiLePhatHuHongNhe);
        } else if (tinhTrangTra === 'HuHongNang_Mat') {
            tienPhatHuHong = Math.round(sach.donGia * QUY_DINH_CHUNG.tiLePhatMatSach);
        }

        const tongTienPhat = tienPhatTre + tienPhatHuHong;

        // Cap nhat phieu muon
        phieu.ngayTra = homNay;
        phieu.tinhTrangTra = tinhTrangTra;
        phieu.tienPhat = tongTienPhat;
        phieu.trangThai = tinhTrangTra === 'HuHongNang_Mat' ? 'MatSach' : 'DaTra';
        phieu.msnv = req.nguoiDung.id;
        await phieu.save();

        // Cap nhat kho (khong cong lai neu mat sach)
        if (tinhTrangTra !== 'HuHongNang_Mat') {
            await Sach.findByIdAndUpdate(sach._id, { $inc: { soQuyen: 1 } });
        }

        // Cap nhat diem uy tin & hang VIP
        if (soNgayTreThucTe === 0 && tinhTrangTra === 'NguyenVen') {
            docGia.diemUyTin += QUY_DINH_CHUNG.diemCongTraDungHan;
            if (docGia.diemUyTin >= QUY_DINH_CHUNG.diemNangHangVIP) {
                docGia.loaiDocGia = 'VIP';
            }
        } else {
            docGia.diemUyTin = Math.max(0, docGia.diemUyTin - QUY_DINH_CHUNG.diemTruTreHan);
        }

        // Mo khoa tai khoan neu khong con phieu qua han nao khac
        if (docGia.trangThaiTaiKhoan === 'BiKhoa') {
            const conPhieuQuaHan = await TheoDoiMuonSach.exists({
                maDocGia: docGia._id,
                trangThai: 'QuaHan'
            });
            if (!conPhieuQuaHan) {
                docGia.trangThaiTaiKhoan = 'HoatDong';
            }
        }

        await docGia.save();

        return res.json({
            thanhCong: true,
            thongBao: 'Xac nhan tra sach thanh cong.',
            duLieu: {
                phieu,
                chiTietPhat: {
                    soNgayTreThucTe,
                    soNgayTinhPhat,
                    tienPhatTre,
                    tienPhatHuHong,
                    tongTienPhat
                },
                diemUyTinMoi: docGia.diemUyTin,
                loaiDocGiaMoi: docGia.loaiDocGia
            }
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = {
    dangKyMuonHangLoat,
    layLichSuMuonCuaToi,
    layTatCaPhieuMuon,
    duyetPhieuMuon,
    tuChoiPhieuMuon,
    huyPhieuMuon,
    giaHanPhieuMuon,
    xacNhanTraSach
};
