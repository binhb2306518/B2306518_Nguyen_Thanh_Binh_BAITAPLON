const cron = require('node-cron');
const TheoDoiMuonSach = require('../mo-hinh/TheoDoiMuonSach');
const DocGia = require('../mo-hinh/DocGia');
const { QUY_DINH_CHUNG } = require('../cau-hinh/quyDinhThuVien');
const { dauNgay, congNgay } = require('../tien-ich/xuLyNgayThang');

/**
 * Tac vu chay ngam luc 00:00 moi ngay:
 * 1. Huy cac phieu ChoDuyet qua han cho (ngayMuon + 2 ngay < homNay).
 * 2. Chuyen cac phieu DangMuon da qua hanTra sang trang thai QuaHan.
 * 3. Khoa tai khoan doc gia co phieu QuaHan.
 */
const chayTacVuKiemTraHangNgay = async () => {
    try {
        const homNay = dauNgay(new Date());
        const mocHuyChoDuyet = congNgay(homNay, -QUY_DINH_CHUNG.soNgayGiuPhieuChoDuyet);

        // 1. Tu dong huy phieu treo ChoDuyet
        const ketQuaHuy = await TheoDoiMuonSach.updateMany(
            { trangThai: 'ChoDuyet', ngayMuon: { $lt: mocHuyChoDuyet } },
            { $set: { trangThai: 'DaHuy' } }
        );

        // 2. Cap nhat phieu DangMuon -> QuaHan
        const phieuQuaHan = await TheoDoiMuonSach.find({
            trangThai: 'DangMuon',
            hanTra: { $lt: homNay }
        }).select('_id maDocGia');

        if (phieuQuaHan.length > 0) {
            const idsPhieu = phieuQuaHan.map((p) => p._id);
            const idsDocGia = [...new Set(phieuQuaHan.map((p) => p.maDocGia))];

            await TheoDoiMuonSach.updateMany(
                { _id: { $in: idsPhieu } },
                { $set: { trangThai: 'QuaHan' } }
            );

            // 3. Khoa tai khoan doc gia vi pham qua han
            await DocGia.updateMany(
                { _id: { $in: idsDocGia }, trangThaiTaiKhoan: 'HoatDong' },
                { $set: { trangThaiTaiKhoan: 'BiKhoa' } }
            );
        }

        console.log(
            `[Cron 00:00] Da huy ${ketQuaHuy.modifiedCount} phieu treo, cap nhat ${phieuQuaHan.length} phieu qua han.`
        );
    } catch (error) {
        console.error('[Cron] Loi tac vu ngam:', error.message);
    }
};

const khoiDongCron = () => {
    cron.schedule('0 0 * * *', chayTacVuKiemTraHangNgay, {
        timezone: 'Asia/Ho_Chi_Minh'
    });
    console.log('[Cron] Da kich hoat lich kiem tra tu dong luc 00:00 hang ngay.');
};

module.exports = { khoiDongCron, chayTacVuKiemTraHangNgay };
