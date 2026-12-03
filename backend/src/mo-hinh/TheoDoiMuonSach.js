const mongoose = require('mongoose');

const theoDoiMuonSachSchema = new mongoose.Schema(
    {
        maDocGia: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'DocGia',
            required: [true, 'Ma doc gia la bat buoc']
        },
        maSach: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Sach',
            required: [true, 'Ma sach la bat buoc']
        },
        msnv: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'NhanVien',
            default: null
        },
        ngayMuon: {
            type: Date,
            required: [true, 'Ngay muon la bat buoc']
        },
        hanTra: {
            type: Date,
            required: [true, 'Han tra la bat buoc']
        },
        ngayTra: {
            type: Date,
            default: null
        },
        trangThai: {
            type: String,
            enum: ['ChoDuyet', 'DangMuon', 'DaTra', 'QuaHan', 'MatSach', 'TuChoi', 'DaHuy'],
            default: 'ChoDuyet'
        },
        soLanGiaHan: {
            type: Number,
            default: 0
        },
        tinhTrangTra: {
            type: String,
            enum: ['NguyenVen', 'HuHongNhe', 'HuHongNang_Mat', null],
            default: null
        },
        tienPhat: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true,
        collection: 'TheoDoiMuonSach'
    }
);

theoDoiMuonSachSchema.index({ maDocGia: 1, trangThai: 1 });
theoDoiMuonSachSchema.index({ maSach: 1, trangThai: 1 });

module.exports = mongoose.model('TheoDoiMuonSach', theoDoiMuonSachSchema);
