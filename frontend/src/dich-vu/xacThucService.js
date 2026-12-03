import apiClient from './apiClient';

export default {
    dangKyDocGia: (duLieu) => apiClient.post('/xac-thuc/dang-ky', duLieu),
    dangNhapDocGia: (duLieu) => apiClient.post('/xac-thuc/dang-nhap', duLieu),
    dangNhapNhanVien: (duLieu) => apiClient.post('/xac-thuc/nhan-vien/dang-nhap', duLieu),
    layThongTinCaNhan: () => apiClient.get('/xac-thuc/toi')
};
