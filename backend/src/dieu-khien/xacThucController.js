const jwt = require('jsonwebtoken');
const DocGia = require('../mo-hinh/DocGia');
const NhanVien = require('../mo-hinh/NhanVien');
const { kiemTraMatKhauManh } = require('../tien-ich/kiemTraHopLe');

const taoToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET || 'ct449_secret', {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });
};

const taoMaDocGiaTuDong = async () => {
    const soLuong = await DocGia.countDocuments();
    return `DG${String(soLuong + 1).padStart(4, '0')}`;
};

/**
 * Dang ky tai khoan doc gia moi.
 */
const dangKyDocGia = async (req, res) => {
    try {
        const { maDocGia, hoLot, ten, ngaySinh, phai, diaChi, dienThoai, password } = req.body;

        if (!hoLot || !ten || !dienThoai || !password) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Vui long nhap day du ho lot, ten, so dien thoai va mat khau.'
            });
        }

        if (!kiemTraMatKhauManh(password)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Mat khau phai tu 8-32 ky tu, gom chu hoa, chu thuong, so va ky tu dac biet (@$!%*?&).'
            });
        }

        const daTonTaiSDT = await DocGia.findOne({ dienThoai });
        if (daTonTaiSDT) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'So dien thoai nay da duoc dang ky.'
            });
        }

        const maMoi = maDocGia || (await taoMaDocGiaTuDong());
        const docGiaMoi = await DocGia.create({
            maDocGia: maMoi,
            hoLot,
            ten,
            ngaySinh,
            phai,
            diaChi,
            dienThoai,
            password
        });

        const token = taoToken({ id: docGiaMoi._id, vaiTro: 'DocGia' });
        const duLieuTraVe = docGiaMoi.toObject();
        delete duLieuTraVe.password;

        return res.status(201).json({
            thanhCong: true,
            thongBao: 'Dang ky tai khoan doc gia thanh cong.',
            token,
            nguoiDung: duLieuTraVe
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * Dang nhap danh cho Doc Gia (bang dienThoai va password).
 */
const dangNhapDocGia = async (req, res) => {
    try {
        const { dienThoai, password } = req.body;
        if (!dienThoai || !password) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Vui long nhap so dien thoai va mat khau.'
            });
        }

        const docGia = await DocGia.findOne({ dienThoai: dienThoai.trim() }).select('+password');
        if (!docGia || !(await docGia.kiemTraMatKhau(password))) {
            return res.status(401).json({
                thanhCong: false,
                thongBao: 'Tai khoan hoac mat khau khong chinh xac.'
            });
        }

        const token = taoToken({ id: docGia._id, vaiTro: 'DocGia' });
        const duLieuTraVe = docGia.toObject();
        delete duLieuTraVe.password;

        return res.json({
            thanhCong: true,
            thongBao: 'Dang nhap thanh cong.',
            token,
            nguoiDung: duLieuTraVe
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * Dang nhap danh cho Nhan Vien (bang msnv va password).
 */
const dangNhapNhanVien = async (req, res) => {
    try {
        const { msnv, password } = req.body;
        if (!msnv || !password) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Vui long nhap MSNV va mat khau.'
            });
        }

        const nhanVien = await NhanVien.findOne({ msnv: msnv.trim() }).select('+password');
        if (!nhanVien || !(await nhanVien.kiemTraMatKhau(password))) {
            return res.status(401).json({
                thanhCong: false,
                thongBao: 'Tai khoan hoac mat khau khong chinh xac.'
            });
        }

        const token = taoToken({
            id: nhanVien._id,
            vaiTro: 'NhanVien',
            chucVu: nhanVien.chucVu
        });
        const duLieuTraVe = nhanVien.toObject();
        delete duLieuTraVe.password;

        return res.json({
            thanhCong: true,
            thongBao: 'Dang nhap quan tri thanh cong.',
            token,
            nguoiDung: duLieuTraVe
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

/**
 * Lay thong tin tai khoan dang dang nhap.
 */
const layThongTinCaNhan = async (req, res) => {
    try {
        if (req.nguoiDung.vaiTro === 'NhanVien') {
            const nhanVien = await NhanVien.findById(req.nguoiDung.id);
            return res.json({ thanhCong: true, vaiTro: 'NhanVien', nguoiDung: nhanVien });
        }
        const docGia = await DocGia.findById(req.nguoiDung.id);
        return res.json({ thanhCong: true, vaiTro: 'DocGia', nguoiDung: docGia });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = {
    dangKyDocGia,
    dangNhapDocGia,
    dangNhapNhanVien,
    layThongTinCaNhan
};
