import { defineStore } from 'pinia';
import { thongBaoThanhCong, thongBaoLoi } from '../tien-ich/thongBao';

export const useTuiSachStore = defineStore('tuiSach', {
    state: () => ({
        danhSach: JSON.parse(localStorage.getItem('tuiSach') || '[]')
    }),
    getters: {
        soLuong: (state) => state.danhSach.length
    },
    actions: {
        luuLocal() {
            localStorage.setItem('tuiSach', JSON.stringify(this.danhSach));
        },
        themVaoTui(sach) {
            if (sach.soQuyen <= 0) {
                thongBaoLoi('Sach nay hien da het trong kho.');
                return;
            }
            const daCo = this.danhSach.some((item) => item._id === sach._id);
            if (daCo) {
                thongBaoLoi('Sach nay da co trong tui muon cua ban.');
                return;
            }
            this.danhSach.push({
                _id: sach._id,
                maSach: sach.maSach,
                tenSach: sach.tenSach,
                hinhAnh: sach.hinhAnh,
                donGia: sach.donGia,
                nguonGoc_TacGia: sach.nguonGoc_TacGia
            });
            this.luuLocal();
            thongBaoThanhCong(`Da them "${sach.tenSach}" vao tui muon.`);
        },
        xoaKhoiTui(idSach) {
            this.danhSach = this.danhSach.filter((item) => item._id !== idSach);
            this.luuLocal();
        },
        xoaTatCa() {
            this.danhSach = [];
            this.luuLocal();
        }
    }
});
