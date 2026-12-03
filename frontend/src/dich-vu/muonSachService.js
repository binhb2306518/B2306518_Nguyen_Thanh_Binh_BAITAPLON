import apiClient from './apiClient';

export default {
    dangKyHangLoat: (danhSachSach) => apiClient.post('/muon-sach/hang-loat', { danhSachSach }),
    layCuaToi: () => apiClient.get('/muon-sach/cua-toi'),
    huyPhieu: (id) => apiClient.put(`/muon-sach/${id}/huy`),
    giaHan: (id) => apiClient.put(`/muon-sach/${id}/gia-han`),
    layTatCa: (params) => apiClient.get('/muon-sach', { params }),
    duyetPhieu: (id) => apiClient.put(`/muon-sach/${id}/duyet`),
    tuChoiPhieu: (id) => apiClient.put(`/muon-sach/${id}/tu-choi`),
    xacNhanTra: (id, tinhTrangTra) => apiClient.put(`/muon-sach/${id}/tra-sach`, { tinhTrangTra })
};
