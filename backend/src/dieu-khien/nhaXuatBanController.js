const NhaXuatBan = require('../mo-hinh/NhaXuatBan');
const Sach = require('../mo-hinh/Sach');

const layDanhSachNhaXuatBan = async (req, res) => {
    try {
        const danhSach = await NhaXuatBan.find().sort({ tenNXB: 1 });
        return res.json({ thanhCong: true, duLieu: danhSach });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const taoNhaXuatBan = async (req, res) => {
    try {
        const nxbMoi = await NhaXuatBan.create(req.body);
        return res.status(201).json({
            thanhCong: true,
            thongBao: 'Them nha xuat ban thanh cong.',
            duLieu: nxbMoi
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const capNhatNhaXuatBan = async (req, res) => {
    try {
        const nxbCapNhat = await NhaXuatBan.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!nxbCapNhat) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay nha xuat ban.' });
        }
        return res.json({
            thanhCong: true,
            thongBao: 'Cap nhat nha xuat ban thanh cong.',
            duLieu: nxbCapNhat
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const xoaNhaXuatBan = async (req, res) => {
    try {
        const conSachLienKet = await Sach.exists({ maNXB: req.params.id });
        if (conSachLienKet) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Khong the xoa nha xuat ban vi van con sach thuoc NXB nay.'
            });
        }

        const nxbDaXoa = await NhaXuatBan.findByIdAndDelete(req.params.id);
        if (!nxbDaXoa) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay nha xuat ban.' });
        }
        return res.json({ thanhCong: true, thongBao: 'Xoa nha xuat ban thanh cong.' });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = {
    layDanhSachNhaXuatBan,
    taoNhaXuatBan,
    capNhatNhaXuatBan,
    xoaNhaXuatBan
};
