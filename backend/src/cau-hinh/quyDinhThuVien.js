/**
 * Cau hinh cac hang so quy dinh nghiep vu thu vien theo hang doc gia.
 */
const QUY_DINH_THEO_HANG = {
    Thuong: {
        soSachToiDa: 5,           // Toi da (ChoDuyet + DangMuon)
        soNgayMuonMacDinh: 14,    // Thoi han muon mac dinh (ngay)
        soLanGiaHanToiDa: 1,      // So lan gia han online toi da
        soNgayGiaHan: 7,          // So ngay cong them moi lan gia han
        soNgayDatTruocToiDa: 3,   // Dat lich truoc toi da (ngay)
        phiPhatMoiNgay: 2000,     // 2.000 VND / ngay tre
        soNgayMienPhat: 0         // Khong mien phat
    },
    VIP: {
        soSachToiDa: 10,
        soNgayMuonMacDinh: 30,
        soLanGiaHanToiDa: 2,
        soNgayGiaHan: 7,
        soNgayDatTruocToiDa: 7,
        phiPhatMoiNgay: 1000,     // 1.000 VND / ngay tre
        soNgayMienPhat: 2         // Mien phat 2 ngay tre dau tien
    }
};

const QUY_DINH_CHUNG = {
    tiLePhatHuHongNhe: 0.3,       // 30% don gia sach
    tiLePhatMatSach: 3.0,         // 300% don gia sach
    diemCongTraDungHan: 10,       // +10 diem uy tin
    diemTruTreHan: 20,            // -20 diem uy tin
    diemTruHuyPhieu: 5,           // -5 diem uy tin
    diemNangHangVIP: 100,         // Dat >= 100 diem -> VIP
    diemDuyTriVIP: 80,            // Duy tri >= 80 diem
    soNgayGiuPhieuChoDuyet: 2     // Qua 2 ngay chua duyet/chua nhan -> tu dong huy
};

const layQuyDinhDocGia = (loaiDocGia = 'Thuong') => {
    return QUY_DINH_THEO_HANG[loaiDocGia] || QUY_DINH_THEO_HANG.Thuong;
};

module.exports = {
    QUY_DINH_THEO_HANG,
    QUY_DINH_CHUNG,
    layQuyDinhDocGia
};
