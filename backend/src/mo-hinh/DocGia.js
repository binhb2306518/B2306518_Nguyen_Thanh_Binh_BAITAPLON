const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { REGEX_SDT, REGEX_HO_TEN, REGEX_TEN } = require('../tien-ich/kiemTraHopLe');

const docGiaSchema = new mongoose.Schema(
    {
        maDocGia: {
            type: String,
            required: [true, 'Ma doc gia la bat buoc'],
            unique: true,
            trim: true
        },
        hoLot: {
            type: String,
            required: [true, 'Ho lot la bat buoc'],
            trim: true,
            minlength: [2, 'Ho lot phai tu 2 ky tu tro len'],
            maxlength: [50, 'Ho lot toi da 50 ky tu'],
            match: [REGEX_HO_TEN, 'Ho lot chi duoc chua chu cai va khoang trang']
        },
        ten: {
            type: String,
            required: [true, 'Ten la bat buoc'],
            trim: true,
            minlength: [1, 'Ten phai tu 1 ky tu tro len'],
            maxlength: [20, 'Ten toi da 20 ky tu'],
            match: [REGEX_TEN, 'Ten chi duoc chua chu cai, khong co khoang trang']
        },
        ngaySinh: {
            type: Date
        },
        phai: {
            type: String,
            enum: ['Nam', 'Nu', 'Khac'],
            default: 'Nam'
        },
        diaChi: {
            type: String,
            trim: true,
            default: ''
        },
        dienThoai: {
            type: String,
            required: [true, 'So dien thoai la bat buoc'],
            unique: true,
            trim: true,
            match: [REGEX_SDT, 'So dien thoai phai gom dung 10 chu so bat dau bang 0']
        },
        password: {
            type: String,
            required: [true, 'Mat khau la bat buoc'],
            select: false
        },
        loaiDocGia: {
            type: String,
            enum: ['Thuong', 'VIP'],
            default: 'Thuong'
        },
        diemUyTin: {
            type: Number,
            default: 0
        },
        trangThaiTaiKhoan: {
            type: String,
            enum: ['HoatDong', 'BiKhoa'],
            default: 'HoatDong'
        }
    },
    {
        timestamps: true,
        collection: 'DocGia'
    }
);

docGiaSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

docGiaSchema.methods.kiemTraMatKhau = async function (matKhauNhap) {
    return bcrypt.compare(matKhauNhap, this.password);
};

module.exports = mongoose.model('DocGia', docGiaSchema);
