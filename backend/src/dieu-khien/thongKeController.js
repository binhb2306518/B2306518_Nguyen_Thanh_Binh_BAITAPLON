const Sach = require('../mo-hinh/Sach');
const DocGia = require('../mo-hinh/DocGia');
const TheoDoiMuonSach = require('../mo-hinh/TheoDoiMuonSach');

const layThongKeTongQuan = async (req, res) => {
    try {
        const [
            tongDauSach,
            tongBanInAgg,
            soPhieuDangMuon,
            soPhieuQuaHan,
            soPhieuChoDuyet,
            tongDocGia,
            sachSapHetHang,
            topSachMuonNhieu,
            thongKeTrangThai
        ] = await Promise.all([
            Sach.countDocuments(),
            Sach.aggregate([{ $group: { _id: null, tong: { $sum: '$soQuyen' } } }]),
            TheoDoiMuonSach.countDocuments({ trangThai: 'DangMuon' }),
            TheoDoiMuonSach.countDocuments({ trangThai: 'QuaHan' }),
            TheoDoiMuonSach.countDocuments({ trangThai: 'ChoDuyet' }),
            DocGia.countDocuments(),
            Sach.find({ soQuyen: { $lte: 5 } }).select('maSach tenSach soQuyen').sort({ soQuyen: 1 }),
            TheoDoiMuonSach.aggregate([
                { $match: { trangThai: { $in: ['DangMuon', 'DaTra', 'QuaHan'] } } },
                { $group: { _id: '$maSach', soLuotMuon: { $sum: 1 } } },
                { $sort: { soLuotMuon: -1 } },
                { $limit: 5 },
                {
                    $lookup: {
                        from: 'Sach',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'thongTinSach'
                    }
                },
                { $unwind: '$thongTinSach' },
                {
                    $project: {
                        maSach: '$thongTinSach.maSach',
                        tenSach: '$thongTinSach.tenSach',
                        soLuotMuon: 1
                    }
                }
            ]),
            TheoDoiMuonSach.aggregate([
                { $group: { _id: '$trangThai', soLuong: { $sum: 1 } } }
            ])
        ]);

        return res.json({
            thanhCong: true,
            duLieu: {
                tongDauSach,
                tongBanIn: tongBanInAgg[0]?.tong || 0,
                soPhieuDangMuon,
                soPhieuQuaHan,
                soPhieuChoDuyet,
                tongDocGia,
                soSachSapHetHang: sachSapHetHang.length,
                sachSapHetHang,
                topSachMuonNhieu,
                thongKeTrangThai
            }
        });
    } catch (error) {
        return res.status(500).json({ thanhCong: false, thongBao: error.message });
    }
};

module.exports = { layThongKeTongQuan };
