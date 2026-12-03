import apiClient from './apiClient';

export default {
    layDanhSach: () => apiClient.get('/nhan-vien'),
    taoMoi: (duLieu) => apiClient.post('/nhan-vien', duLieu),
    capNhat: (id, duLieu) => apiClient.put(`/nhan-vien/${id}`, duLieu),
    xoa: (id) => apiClient.delete(`/nhan-vien/${id}`),
    capNhatHoSoCaNhan: (duLieu) => apiClient.put('/nhan-vien/ho-so-ca-nhan', duLieu),
    doiMatKhau: (duLieu) => apiClient.put('/nhan-vien/doi-mat-khau', duLieu)
};
