const NhanVien = require('../mo-hinh/NhanVien');
const { kiemTraMatKhauManh } = require('../tien-ich/kiemTraHopLe');

const layDanhSachNhanVien = async (req, res) => {
    try {
        const danhSach = await NhanVien.find().sort({ createdAt: -1 });
        return res.json({ thanhCong: true, duLieu: danhSach });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const taoNhanVien = async (req, res) => {
    try {
        if (!kiemTraMatKhauManh(req.body.password)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Mat khau phai tu 8-32 ky tu, gom chu hoa, chu thuong, so va ky tu dac biet (@$!%*?&).'
            });
        }
        const nhanVienMoi = await NhanVien.create(req.body);
        const duLieu = nhanVienMoi.toObject();
        delete duLieu.password;
        return res.status(201).json({
            thanhCong: true,
            thongBao: 'Them nhan vien thanh cong.',
            duLieu
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const capNhatNhanVien = async (req, res) => {
    try {
        const { hoTenNV, chucVu, diaChi, soDienThoai, password } = req.body;
        const nhanVien = await NhanVien.findById(req.params.id);
        if (!nhanVien) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay nhan vien.' });
        }

        if (hoTenNV !== undefined) nhanVien.hoTenNV = hoTenNV;
        if (chucVu !== undefined) nhanVien.chucVu = chucVu;
        if (diaChi !== undefined) nhanVien.diaChi = diaChi;
        if (soDienThoai !== undefined) nhanVien.soDienThoai = soDienThoai;
        if (password) nhanVien.password = password;

        await nhanVien.save();
        const duLieu = nhanVien.toObject();
        delete duLieu.password;

        return res.json({
            thanhCong: true,
            thongBao: 'Cap nhat nhan vien thanh cong.',
            duLieu
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const xoaNhanVien = async (req, res) => {
    try {
        if (req.params.id === String(req.nguoiDung.id)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Khong the tu xoa tai khoan dang dang nhap.'
            });
        }
        const nhanVienDaXoa = await NhanVien.findByIdAndDelete(req.params.id);
        if (!nhanVienDaXoa) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay nhan vien.' });
        }
        return res.json({ thanhCong: true, thongBao: 'Xoa nhan vien thanh cong.' });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

const capNhatHoSoCaNhan = async (req, res) => {
    try {
        const nhanVien = await NhanVien.findById(req.nguoiDung.id);
        if (!nhanVien) {
            return res.status(404).json({ thanhCong: false, thongBao: 'Khong tim thay nhan vien.' });
        }

        // Chi cho phep cap nhat soDienThoai, diaChi; chi Admin moi duoc sua hoTenNV
        // Tuyet doi bo qua msnv va chucVu tu req.body
        const { hoTenNV, soDienThoai, diaChi } = req.body;
        if (soDienThoai !== undefined) nhanVien.soDienThoai = soDienThoai;
        if (diaChi !== undefined) nhanVien.diaChi = diaChi;
        if (req.nguoiDung.chucVu === 'Admin' && hoTenNV !== undefined) {
            nhanVien.hoTenNV = hoTenNV;
        }

        await nhanVien.save();
        const duLieu = nhanVien.toObject();
        delete duLieu.password;

        return res.json({
            thanhCong: true,
            thongBao: 'Cap nhat ho so ca nhan thanh cong.',
            duLieu
        });
    } catch (error) {
        return res.status(400).json({ thanhCong: false, thongBao: error.message });
    }
};

const doiMatKhauNhanVien = async (req, res) => {
    try {
        const { matKhauCu, matKhauMoi } = req.body;
        if (!matKhauCu || !matKhauMoi) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Vui long nhap day du mat khau cu va mat khau moi.'
            });
        }
        if (!kiemTraMatKhauManh(matKhauMoi)) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Mat khau moi phai tu 8-32 ky tu, gom chu hoa, chu thuong, so va ky tu dac biet (@$!%*?&).'
            });
        }

        const nhanVien = await NhanVien.findById(req.nguoiDung.id).select('+password');
        if (!nhanVien || !(await nhanVien.kiemTraMatKhau(matKhauCu))) {
            return res.status(400).json({
                thanhCong: false,
                thongBao: 'Mat khau hien tai khong chinh xac.'
            });
        }

        nhanVien.password = matKhauMoi;
        await nhanVien.save();

        return res.json({ thanhCong: true, thongBao: 'Doi mat khau thanh cong.' });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = {
    layDanhSachNhanVien,
    taoNhanVien,
    capNhatNhanVien,
    xoaNhanVien,
    capNhatHoSoCaNhan,
    doiMatKhauNhanVien
};
