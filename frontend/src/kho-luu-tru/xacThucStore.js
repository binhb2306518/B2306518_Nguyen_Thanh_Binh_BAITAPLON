import { defineStore } from 'pinia';
import xacThucService from '../dich-vu/xacThucService';

export const useXacThucStore = defineStore('xacThuc', {
    state: () => ({
        token: localStorage.getItem('token') || null,
        vaiTro: localStorage.getItem('vaiTro') || null, // 'DocGia' | 'NhanVien'
        nguoiDung: JSON.parse(localStorage.getItem('nguoiDung') || 'null')
    }),
    getters: {
        daDangNhap: (state) => Boolean(state.token && state.nguoiDung),
        laNhanVien: (state) => state.vaiTro === 'NhanVien',
        laAdmin: (state) => state.vaiTro === 'NhanVien' && state.nguoiDung?.chucVu === 'Admin',
        laDocGia: (state) => state.vaiTro === 'DocGia'
    },
    actions: {
        luuPhien(token, vaiTro, nguoiDung) {
            this.token = token;
            this.vaiTro = vaiTro;
            this.nguoiDung = nguoiDung;
            localStorage.setItem('token', token);
            localStorage.setItem('vaiTro', vaiTro);
            localStorage.setItem('nguoiDung', JSON.stringify(nguoiDung));
        },
        async dangNhapDocGia(duLieu) {
            const res = await xacThucService.dangNhapDocGia(duLieu);
            this.luuPhien(res.token, 'DocGia', res.nguoiDung);
            return res;
        },
        async dangKyDocGia(duLieu) {
            const res = await xacThucService.dangKyDocGia(duLieu);
            this.luuPhien(res.token, 'DocGia', res.nguoiDung);
            return res;
        },
        async dangNhapNhanVien(duLieu) {
            const res = await xacThucService.dangNhapNhanVien(duLieu);
            this.luuPhien(res.token, 'NhanVien', res.nguoiDung);
            return res;
        },
        async taiLaiThongTin() {
            if (!this.token) return;
            const res = await xacThucService.layThongTinCaNhan();
            this.vaiTro = res.vaiTro;
            this.nguoiDung = res.nguoiDung;
            localStorage.setItem('vaiTro', res.vaiTro);
            localStorage.setItem('nguoiDung', JSON.stringify(res.nguoiDung));
        },
        dangXuat() {
            this.token = null;
            this.vaiTro = null;
            this.nguoiDung = null;
            localStorage.removeItem('token');
            localStorage.removeItem('vaiTro');
            localStorage.removeItem('nguoiDung');
        }
    }
});
