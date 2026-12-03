const REGEX_SDT = /^0\d{9}$/;
const REGEX_MAT_KHAU_MANH = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,32}$/;
const REGEX_HO_TEN = /^[\p{L}\s]+$/u;
const REGEX_TEN = /^[\p{L}]+$/u;

const kiemTraMatKhauManh = (password) => {
    return typeof password === 'string' && REGEX_MAT_KHAU_MANH.test(password);
};

const kiemTraTuoiToiThieu = (ngaySinh, tuoiToiThieu = 10) => {
    if (!ngaySinh) return true;
    const d = new Date(ngaySinh);
    if (isNaN(d.getTime())) return false;
    const homNay = new Date();
    if (d >= homNay) return false;
    const tuoi = homNay.getFullYear() - d.getFullYear();
    return tuoi >= tuoiToiThieu;
};

module.exports = {
    REGEX_SDT,
    REGEX_MAT_KHAU_MANH,
    REGEX_HO_TEN,
    REGEX_TEN,
    kiemTraMatKhauManh,
    kiemTraTuoiToiThieu
};
