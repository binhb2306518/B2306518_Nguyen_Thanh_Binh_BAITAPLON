const Sach = require('../mo-hinh/Sach');
const TheoDoiMuonSach = require('../mo-hinh/TheoDoiMuonSach');

/**
 * Lay danh sach sach co tim kiem, loc theo NXB/nam xuat ban va phan trang.
 */
const layDanhSachSach = async (req, res) => {
    try {
        const { tuKhoa, maNXB, namXuatBan, trang = 1, gioiHan = 12 } = req.query;
        const boLoc = {};

        if (tuKhoa) {
            boLoc.$or = [
                { tenSach: { $regex: tuKhoa, $options: 'i' } },
                { nguonGoc_TacGia: { $regex: tuKhoa, $options: 'i' } },
                { maSach: { $regex: tuKhoa, $options: 'i' } }
            ];
        }
        if (maNXB) boLoc.maNXB = maNXB;
        if (namXuatBan) boLoc.namXuatBan = Number(namXuatBan);

        const soTrang = Math.max(1, Number(trang));
        const soLuong = Math.max(1, Number(gioiHan));
        const boQua = (soTrang - 1) * soLuong;

        const [danhSach, tongSo] = await Promise.all([
            Sach.find(boLoc)
                .populate('maNXB', 'maNXB tenNXB')
                .sort({ createdAt: -1 })
                .skip(boQua)
                .limit(soLuong),
            Sach.countDocuments(boLoc)
        ]);

        return res.json({
            thanhCong: true,
            duLieu: danhSach,
            phanTrang: {
                trangHienTai: soTrang,
                gioiHan: soLuong,
                tongSo,
                tongSoTrang: Math.ceil(tongSo / soLuong)
            }
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const layChiTietSach = async (req, res) => {
    try {
        const sach = await Sach.findById(req.params.id).populate('maNXB', 'maNXB tenNXB diaChi');
        if (!sach) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay sach.' });
        }
        return res.json({ thanhCong: true, duLieu: sach });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const taoSach = async (req, res) => {
    try {
        const sachMoi = await Sach.create(req.body);
        return res.status(201).json({
            thanhCong: true,
            thongBao: 'Them sach moi thanh cong.',
            duLieu: sachMoi
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const capNhatSach = async (req, res) => {
    try {
        const sachCapNhat = await Sach.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!sachCapNhat) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay sach.' });
        }
        return res.json({
            thanhCong: true,
            thongBao: 'Cap nhat sach thanh cong.',
            duLieu: sachCapNhat
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const xoaSach = async (req, res) => {
    try {
        const dangDuocMuon = await TheoDoiMuonSach.exists({
            maSach: req.params.id,
            trangThai: { $in: ['ChoDuyet', 'DangMuon', 'QuaHan'] }
        });
        if (dangDuocMuon) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Khong the xoa sach dang co phieu cho duyet hoac dang muon.'
            });
        }

        const sachDaXoa = await Sach.findByIdAndDelete(req.params.id);
        if (!sachDaXoa) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay sach.' });
        }
        return res.json({ thanhCong: true, thongBao: 'Xoa sach thanh cong.' });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = {
    layDanhSachSach,
    layChiTietSach,
    taoSach,
    capNhatSach,
    xoaSach
};
