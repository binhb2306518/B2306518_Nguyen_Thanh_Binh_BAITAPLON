const MOT_NGAY_MS = 24 * 60 * 60 * 1000;

/**
 * Chuan hoa ngay ve dau ngay (00:00:00.000) theo gio dia phuong.
 */
const dauNgay = (ngay = new Date()) => {
    const d = new Date(ngay);
    d.setHours(0, 0, 0, 0);
    return d;
};

/**
 * Cong them so ngay vao mot moc thoi gian.
 */
const congNgay = (ngay, soNgay) => {
    const d = new Date(ngay);
    d.setDate(d.getDate() + soNgay);
    return d;
};

/**
 * Tinh so ngay tre giua ngayTra (mac dinh hom nay) va hanTra.
 * Tra ve 0 neu chua tre.
 */
const tinhSoNgayTre = (hanTra, ngayTra = new Date()) => {
    const h = dauNgay(hanTra);
    const t = dauNgay(ngayTra);
    const hieu = t.getTime() - h.getTime();
    if (hieu <= 0) return 0;
    return Math.ceil(hieu / MOT_NGAY_MS);
};

module.exports = {
    MOT_NGAY_MS,
    dauNgay,
    congNgay,
    tinhSoNgayTre
};
