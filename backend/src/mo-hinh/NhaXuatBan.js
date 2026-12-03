const mongoose = require('mongoose');

const nhaXuatBanSchema = new mongoose.Schema(
    {
        maNXB: {
            type: String,
            required: [true, 'Ma nha xuat ban la bat buoc'],
            unique: true,
            trim: true
        },
        tenNXB: {
            type: String,
            required: [true, 'Ten nha xuat ban la bat buoc'],
            unique: true,
            trim: true,
            minlength: [2, 'Ten NXB phai tu 2 ky tu tro len'],
            maxlength: [100, 'Ten NXB toi da 100 ky tu']
        },
        diaChi: {
            type: String,
            required: [true, 'Dia chi nha xuat ban la bat buoc'],
            trim: true,
            minlength: [5, 'Dia chi phai tu 5 ky tu tro len'],
            maxlength: [200, 'Dia chi toi da 200 ky tu']
        }
    },
    {
        timestamps: true,
        collection: 'NhaXuatBan'
    }
);

module.exports = mongoose.model('NhaXuatBan', nhaXuatBanSchema);
