const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { REGEX_HO_TEN } = require('../tien-ich/kiemTraHopLe');

const nhanVienSchema = new mongoose.Schema(
    {
        msnv: {
            type: String,
            required: [true, 'Ma so nhan vien la bat buoc'],
            unique: true,
            trim: true
        },
        hoTenNV: {
            type: String,
            required: [true, 'Ho ten nhan vien la bat buoc'],
            trim: true,
            minlength: [3, 'Ho ten nhan vien phai tu 3 ky tu tro len'],
            maxlength: [60, 'Ho ten nhan vien toi da 60 ky tu'],
            match: [REGEX_HO_TEN, 'Ho ten chi duoc chua chu cai va khoang trang']
        },
        password: {
            type: String,
            required: [true, 'Mat khau la bat buoc'],
            select: false
        },
        chucVu: {
            type: String,
            enum: ['Admin', 'Thủ thư'],
            default: 'Thủ thư'
        },
        diaChi: {
            type: String,
            trim: true,
            default: ''
        },
        soDienThoai: {
            type: String,
            trim: true,
            default: ''
        }
    },
    {
        timestamps: true,
        collection: 'NhanVien'
    }
);

nhanVienSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

nhanVienSchema.methods.kiemTraMatKhau = async function (matKhauNhap) {
    return bcrypt.compare(matKhauNhap, this.password);
};

module.exports = mongoose.model('NhanVien', nhanVienSchema);
