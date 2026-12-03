import apiClient from './apiClient';

export default {
    layDanhSach: (params) => apiClient.get('/doc-gia', { params }),
    capNhatHoSo: (duLieu) => apiClient.put('/doc-gia/ho-so', duLieu),
    doiMatKhau: (duLieu) => apiClient.put('/doc-gia/doi-mat-khau', duLieu),
    thayDoiTrangThai: (id, duLieu) => apiClient.put(`/doc-gia/${id}/trang-thai`, duLieu)
};
