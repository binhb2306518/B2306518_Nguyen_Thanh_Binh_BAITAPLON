import { defineStore } from 'pinia';
import { thongBaoThanhCong } from '../tien-ich/thongBao';

export const useYeuThichStore = defineStore('yeuThich', {
    state: () => ({
        danhSach: JSON.parse(localStorage.getItem('sachYeuThich') || '[]')
    }),
    getters: {
        soLuong: (state) => state.danhSach.length,
        laYeuThich: (state) => (idSach) => state.danhSach.some((item) => item._id === idSach)
    },
    actions: {
        luuLocal() {
            localStorage.setItem('sachYeuThich', JSON.stringify(this.danhSach));
        },
        chuyenTrangThai(sach) {
            const daCo = this.danhSach.some((item) => item._id === sach._id);
            if (daCo) {
                this.danhSach = this.danhSach.filter((item) => item._id !== sach._id);
                this.luuLocal();
                thongBaoThanhCong(`Đã bỏ "${sach.tenSach}" khỏi sách yêu thích.`);
            } else {
                this.danhSach.push({
                    _id: sach._id,
                    maSach: sach.maSach,
                    tenSach: sach.tenSach,
                    hinhAnh: sach.hinhAnh,
                    donGia: sach.donGia,
                    soQuyen: sach.soQuyen,
                    namXuatBan: sach.namXuatBan,
                    maNXB: sach.maNXB,
                    nguonGoc_TacGia: sach.nguonGoc_TacGia
                });
                this.luuLocal();
                thongBaoThanhCong(`Đã lưu "${sach.tenSach}" vào sách yêu thích.`);
            }
        },
        xoaKhoiYeuThich(idSach) {
            this.danhSach = this.danhSach.filter((item) => item._id !== idSach);
            this.luuLocal();
        }
    }
});
