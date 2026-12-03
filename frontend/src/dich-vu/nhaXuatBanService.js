import apiClient from './apiClient';

export default {
    layDanhSach: () => apiClient.get('/nha-xuat-ban'),
    taoMoi: (duLieu) => apiClient.post('/nha-xuat-ban', duLieu),
    capNhat: (id, duLieu) => apiClient.put(`/nha-xuat-ban/${id}`, duLieu),
    xoa: (id) => apiClient.delete(`/nha-xuat-ban/${id}`)
};
