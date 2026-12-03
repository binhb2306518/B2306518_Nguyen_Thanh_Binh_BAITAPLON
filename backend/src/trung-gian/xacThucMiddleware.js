const jwt = require('jsonwebtoken');
const DocGia = require('../mo-hinh/DocGia');
const NhanVien = require('../mo-hinh/NhanVien');

/**
 * Xac thuc JWT tu header Authorization: Bearer <token>.
 * Gan thong tin nguoi dung (id, vaiTro, chucVu / loaiDocGia) vao req.nguoiDung.
 */
const xacThucToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                thanhCong: false,
                thongBao: 'Vui long dang nhap de tiep tuc.'
            });
        }

        const token = authHeader.split(' ')[1];
        const giaiMa = jwt.verify(token, process.env.JWT_SECRET || 'ct449_secret');

        if (giaiMa.vaiTro === 'NhanVien') {
            const nhanVien = await NhanVien.findById(giaiMa.id);
            if (!nhanVien) {
                return res.status(401).json({ thanhCong: false, thongBao: 'Tai khoan nhan vien khong ton tai.' });
            }
            req.nguoiDung = {
                id: nhanVien._id,
                vaiTro: 'NhanVien',
                chucVu: nhanVien.chucVu,
                msnv: nhanVien.msnv,
                hoTen: nhanVien.hoTenNV
            };
        } else {
            const docGia = await DocGia.findById(giaiMa.id);
            if (!docGia) {
                return res.status(401).json({ thanhCong: false, thongBao: 'Tai khoan doc gia khong ton tai.' });
            }
            req.nguoiDung = {
                id: docGia._id,
                vaiTro: 'DocGia',
                maDocGia: docGia.maDocGia,
                loaiDocGia: docGia.loaiDocGia,
                trangThaiTaiKhoan: docGia.trangThaiTaiKhoan
            };
        }

        next();
    } catch (error) {
        return res.status(401).json({
            thanhCong: false,
            thongBao: 'Phien dang nhap khong hop le hoac da het han.'
        });
    }
};

const laNhanVien = (req, res, next) => {
    if (!req.nguoiDung || req.nguoiDung.vaiTro !== 'NhanVien') {
        return res.status(403).json({
            thanhCong: false,
            thongBao: 'Ban khong co quyen truy cap chuc nang nhan vien.'
        });
    }
    next();
};

const laAdmin = (req, res, next) => {
    if (!req.nguoiDung || req.nguoiDung.vaiTro !== 'NhanVien' || req.nguoiDung.chucVu !== 'Admin') {
        return res.status(403).json({
            thanhCong: false,
            thongBao: 'Chi Admin moi co quyen thuc hien thao tac nay.'
        });
    }
    next();
};

const laDocGia = (req, res, next) => {
    if (!req.nguoiDung || req.nguoiDung.vaiTro !== 'DocGia') {
        return res.status(403).json({
            thanhCong: false,
            thongBao: 'Chuc nang nay chi danh cho doc gia.'
        });
    }
    next();
};

module.exports = {
    xacThucToken,
    laNhanVien,
    laAdmin,
    laDocGia
};
