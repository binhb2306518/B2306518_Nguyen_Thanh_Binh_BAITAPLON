const DocGia = require('../mo-hinh/DocGia');
const { kiemTraMatKhauManh } = require('../tien-ich/kiemTraHopLe');

const layDanhSachDocGia = async (req, res) => {
    try {
        const { tuKhoa } = req.query;
        const boLoc = {};
        if (tuKhoa) {
            boLoc.$or = [
                { maDocGia: { $regex: tuKhoa, $options: 'i' } },
                { hoLot: { $regex: tuKhoa, $options: 'i' } },
                { ten: { $regex: tuKhoa, $options: 'i' } },
                { dienThoai: { $regex: tuKhoa, $options: 'i' } }
            ];
        }
        const danhSach = await DocGia.find(boLoc).sort({ createdAt: -1 });
        return res.json({ thanhCong: true, duLieu: danhSach });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const capNhatHoSoDocGia = async (req, res) => {
    try {
        const { hoLot, ten, ngaySinh, phai, diaChi, dienThoai } = req.body;
        const docGia = await DocGia.findByIdAndUpdate(
            req.nguoiDung.id,
            { hoLot, ten, ngaySinh, phai, diaChi, dienThoai },
            { new: true, runValidators: true }
        );
        return res.json({
            thanhCong: true,
            thongBao: 'Cap nhat ho so thanh cong.',
            duLieu: docGia
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const doiMatKhauDocGia = async (req, res) => {
    try {
        const { matKhauCu, matKhauMoi } = req.body;
        if (!matKhauCu || !matKhauMoi) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Vui long nhap mat khau cu va mat khau moi.'
            });
        }
        if (!kiemTraMatKhauManh(matKhauMoi)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Mat khau moi phai tu 8-32 ky tu, gom chu hoa, chu thuong, so va ky tu dac biet (@$!%*?&).'
            });
        }

        const docGia = await DocGia.findById(req.nguoiDung.id).select('+password');
        if (!(await docGia.kiemTraMatKhau(matKhauCu))) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Mat khau cu khong chinh xac.'
            });
        }

        docGia.password = matKhauMoi;
        await docGia.save();

        return res.json({ thanhCong: true, thongBao: 'Doi mat khau thanh cong.' });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const thayDoiTrangThaiDocGia = async (req, res) => {
    try {
        const { trangThaiTaiKhoan, loaiDocGia } = req.body;
        const duLieuCapNhat = {};
        if (trangThaiTaiKhoan) duLieuCapNhat.trangThaiTaiKhoan = trangThaiTaiKhoan;
        if (loaiDocGia) duLieuCapNhat.loaiDocGia = loaiDocGia;

        const docGia = await DocGia.findByIdAndUpdate(req.params.id, duLieuCapNhat, {
            new: true,
            runValidators: true
        });
        if (!docGia) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay doc gia.' });
        }
        return res.json({
            thanhCong: true,
            thongBao: 'Cap nhat trang thai doc gia thanh cong.',
            duLieu: docGia
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = {
    layDanhSachDocGia,
    capNhatHoSoDocGia,
    doiMatKhauDocGia,
    thayDoiTrangThaiDocGia
};
