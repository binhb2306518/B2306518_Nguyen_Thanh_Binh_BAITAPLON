import { createRouter, createWebHistory } from 'vue-router';
import { useXacThucStore } from '../kho-luu-tru/xacThucStore';

import KhungDocGia from '../khung-giao-dien/KhungDocGia.vue';
import KhungQuanTri from '../khung-giao-dien/KhungQuanTri.vue';

import TrangChu from '../trang/doc-gia/TrangChu.vue';
import DangNhapDocGia from '../trang/doc-gia/DangNhapDocGia.vue';
import KhoSach from '../trang/doc-gia/KhoSach.vue';
import SachYeuThich from '../trang/doc-gia/SachYeuThich.vue';
import NoiQuyThuVien from '../trang/doc-gia/NoiQuyThuVien.vue';
import LienHe from '../trang/doc-gia/LienHe.vue';
import ChiTietSach from '../trang/doc-gia/ChiTietSach.vue';
import TuiSachMuon from '../trang/doc-gia/TuiSachMuon.vue';
import HoSoCaNhan from '../trang/doc-gia/HoSoCaNhan.vue';
import LichSuMuonTra from '../trang/doc-gia/LichSuMuonTra.vue';

import DangNhapQuanTri from '../trang/quan-tri/DangNhapQuanTri.vue';
import TongQuan from '../trang/quan-tri/TongQuan.vue';
import QuanLyMuonTra from '../trang/quan-tri/QuanLyMuonTra.vue';
import QuanLySach from '../trang/quan-tri/QuanLySach.vue';
import QuanLyNhaXuatBan from '../trang/quan-tri/QuanLyNhaXuatBan.vue';
import QuanLyDocGia from '../trang/quan-tri/QuanLyDocGia.vue';
import QuanLyNhanVien from '../trang/quan-tri/QuanLyNhanVien.vue';
import HoSoQuanTri from '../trang/quan-tri/HoSoQuanTri.vue';

const routes = [
    {
        path: '/',
        component: KhungDocGia,
        children: [
            { path: '', name: 'TrangChu', component: TrangChu },
            { path: 'kho-sach', name: 'KhoSach', component: KhoSach },
            { path: 'sach-yeu-thich', name: 'SachYeuThich', component: SachYeuThich },
            { path: 'noi-quy', name: 'NoiQuyThuVien', component: NoiQuyThuVien },
            { path: 'lien-he', name: 'LienHe', component: LienHe },
            { path: 'sach/:id', name: 'ChiTietSach', component: ChiTietSach },
            { path: 'tui-sach', name: 'TuiSachMuon', component: TuiSachMuon },
            { path: 'ho-so', name: 'HoSoCaNhan', component: HoSoCaNhan, meta: { canDocGia: true } },
            { path: 'lich-su', name: 'LichSuMuonTra', component: LichSuMuonTra }
        ]
    },
    {
        path: '/dang-nhap',
        name: 'DangNhapDocGia',
        component: DangNhapDocGia
    },
    {
        path: '/quan-tri/dang-nhap',
        name: 'DangNhapQuanTri',
        component: DangNhapQuanTri
    },
    {
        path: '/quan-tri',
        component: KhungQuanTri,
        meta: { canNhanVien: true },
        children: [
            { path: '', redirect: '/quan-tri/tong-quan' },
            { path: 'tong-quan', name: 'TongQuan', component: TongQuan },
            { path: 'muon-tra', name: 'QuanLyMuonTra', component: QuanLyMuonTra },
            { path: 'sach', name: 'QuanLySach', component: QuanLySach },
            { path: 'nha-xuat-ban', name: 'QuanLyNhaXuatBan', component: QuanLyNhaXuatBan },
            { path: 'doc-gia', name: 'QuanLyDocGia', component: QuanLyDocGia },
            { path: 'nhan-vien', name: 'QuanLyNhanVien', component: QuanLyNhanVien, meta: { canAdmin: true } },
            { path: 'ho-so', name: 'HoSoQuanTri', component: HoSoQuanTri }
        ]
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const xacThuc = useXacThucStore();
    if (to.meta.canNhanVien && !xacThuc.laNhanVien) {
        return next({ name: 'DangNhapQuanTri' });
    }
    if (to.meta.canAdmin && !xacThuc.laAdmin) {
        return next({ name: 'TongQuan' });
    }
    if (to.meta.canDocGia && !xacThuc.laDocGia) {
        return next({ name: 'TrangChu' });
    }
    next();
});

export default router;
