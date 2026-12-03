import apiClient from './apiClient';

export default {
    layDanhSach: (params) => apiClient.get('/sach', { params }),
    layChiTiet: (id) => apiClient.get(`/sach/${id}`),
    taoMoi: (duLieu) => apiClient.post('/sach', duLieu),
    capNhat: (id, duLieu) => apiClient.put(`/sach/${id}`, duLieu),
    xoa: (id) => apiClient.delete(`/sach/${id}`)
};
