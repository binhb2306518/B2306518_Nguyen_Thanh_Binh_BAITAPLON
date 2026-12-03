export const REGEX_SDT = /^0\d{9}$/;
export const REGEX_MAT_KHAU_MANH = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,32}$/;
export const REGEX_HO_TEN = /^[\p{L}\s]+$/u;
export const REGEX_TEN = /^[\p{L}]+$/u;

export const THONG_BAO_MAT_KHAU =
    'Mật khẩu 8–32 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt (@$!%*?&).';

export const kiemTraDangKyDocGia = (form) => {
    const loi = {};
    const hoLot = (form.hoLot || '').trim();
    const ten = (form.ten || '').trim();
    const diaChi = (form.diaChi || '').trim();
    const dienThoai = (form.dienThoai || '').trim();

    if (hoLot.length < 2 || hoLot.length > 50 || !REGEX_HO_TEN.test(hoLot)) {
        loi.hoLot = 'Họ lót từ 2–50 ký tự, chỉ chứa chữ cái và khoảng trắng.';
    }
    if (ten.length < 1 || ten.length > 20 || !REGEX_TEN.test(ten)) {
        loi.ten = 'Tên từ 1–20 ký tự, chỉ chứa chữ cái (không có khoảng trắng).';
    }
    if (diaChi.length < 5 || diaChi.length > 200) {
        loi.diaChi = 'Địa chỉ phải từ 5–200 ký tự.';
    }
    if (!REGEX_SDT.test(dienThoai)) {
        loi.dienThoai = 'Số điện thoại phải gồm đúng 10 chữ số bắt đầu bằng 0.';
    }
    if (!REGEX_MAT_KHAU_MANH.test(form.password || '')) {
        loi.password = THONG_BAO_MAT_KHAU;
    }
    if (form.xacNhanPassword !== form.password) {
        loi.xacNhanPassword = 'Xác nhận mật khẩu không khớp.';
    }
    return loi;
};
