const mongoose = require('mongoose');

const sachSchema = new mongoose.Schema(
    {
        maSach: {
            type: String,
            required: [true, 'Ma sach la bat buoc'],
            unique: true,
            trim: true
        },
        tenSach: {
            type: String,
            required: [true, 'Ten sach la bat buoc'],
            trim: true,
            minlength: [2, 'Ten sach phai tu 2 ky tu tro len'],
            maxlength: [200, 'Ten sach toi da 200 ky tu']
        },
        donGia: {
            type: Number,
            required: [true, 'Don gia la bat buoc'],
            min: [1000, 'Don gia phai tu 1.000 VND tro len']
        },
        soQuyen: {
            type: Number,
            required: [true, 'So quyen la bat buoc'],
            min: [0, 'So quyen khong duoc am'],
            default: 0
        },
        namXuatBan: {
            type: Number,
            required: [true, 'Nam xuat ban la bat buoc'],
            min: [1900, 'Nam xuat ban phai tu 1900 tro len'],
            max: [2026, 'Nam xuat ban khong duoc vuot qua nam hien tai']
        },
        maNXB: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'NhaXuatBan',
            required: [true, 'Nha xuat ban la bat buoc']
        },
        nguonGoc_TacGia: {
            type: String,
            required: [true, 'Nguon goc / Tac gia la bat buoc'],
            trim: true,
            minlength: [2, 'Ten tac gia phai tu 2 ky tu tro len'],
            maxlength: [100, 'Ten tac gia toi da 100 ky tu']
        },
        hinhAnh: {
            type: String,
            default: 'https://placehold.co/300x400/0F4C5C/FFFFFF?text=Sach'
        },
        moTa: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true,
        collection: 'Sach'
    }
);

sachSchema.index({ tenSach: 'text', nguonGoc_TacGia: 'text', maSach: 'text' });

module.exports = mongoose.model('Sach', sachSchema);
