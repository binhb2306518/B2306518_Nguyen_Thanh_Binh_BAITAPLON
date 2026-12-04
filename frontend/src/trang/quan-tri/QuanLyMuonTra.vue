<template>
    <div>
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <h3 class="fw-bold text-chinh mb-0">Quản Lý Mượn – Trả Sách</h3>
            <div class="d-flex flex-wrap gap-2">
                <button
                    v-for="tt in danhSachTrangThai"
                    :key="tt.giaTri"
                    class="btn btn-sm"
                    :class="trangThaiLoc === tt.giaTri ? 'btn-chinh' : 'btn-outline-secondary'"
                    @click="trangThaiLoc = tt.giaTri; taiDuLieu()"
                >
                    {{ tt.nhan }}
                </button>
            </div>
        </div>

        <div class="card p-3">
            <div class="row g-2 mb-3">
                <div class="col-md-6">
                    <input v-model="tuKhoa" class="form-control form-control-sm" placeholder="Tìm theo tên độc giả, SĐT, tên sách, mã sách..." />
                </div>
            </div>
            <div class="table-responsive">
                <table class="table align-middle small">
                    <thead>
                        <tr>
                            <th>Độc giả</th>
                            <th>Thông tin sách</th>
                            <th>Ngày mượn / Hạn trả</th>
                            <th>Trạng thái</th>
                            <th>Phí phạt</th>
                            <th class="text-end">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="p in danhSachPhanTrang" :key="p._id">
                            <td>
                                <div class="fw-bold text-chinh">{{ p.maDocGia?.hoLot }} {{ p.maDocGia?.ten }}</div>
                                <div class="text-phu">{{ p.maDocGia?.dienThoai }} • {{ p.maDocGia?.loaiDocGia }}</div>
                            </td>
                            <td>
                                <div class="fw-semibold">{{ p.maSach?.tenSach }}</div>
                                <div class="text-phu">{{ p.maSach?.maSach }}</div>
                            </td>
                            <td>
                                <div>Mượn: {{ dinhDangNgay(p.ngayMuon) }}</div>
                                <div class="text-phu">Hạn: {{ dinhDangNgay(p.hanTra) }}</div>
                            </td>
                            <td>
                                <span class="badge rounded-pill" :class="mauTrangThai(p.trangThai)">{{ p.trangThai }}</span>
                            </td>
                            <td class="fw-semibold text-danger">{{ p.tienPhat > 0 ? dinhDangTien(p.tienPhat) : '-' }}</td>
                            <td class="text-end text-nowrap">
                                <template v-if="p.trangThai === 'ChoDuyet'">
                                    <button class="btn btn-success btn-sm me-1" @click="duyet(p._id)">
                                        <i class="fa-solid fa-check me-1"></i> Duyệt
                                    </button>
                                    <button class="btn btn-danger btn-sm" @click="tuChoi(p._id)">
                                        <i class="fa-solid fa-xmark me-1"></i> Từ chối
                                    </button>
                                </template>
                                <button
                                    v-if="['DangMuon', 'QuaHan'].includes(p.trangThai)"
                                    class="btn btn-nhan btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#modalTraSach"
                                    @click="phieuDangChon = p"
                                >
                                    <i class="fa-solid fa-rotate-left me-1"></i> Nhận trả sách
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <PhanTrangBang
                :tongSo="danhSachLoc.length"
                v-model:trangHienTai="trangHienTai"
                v-model:gioiHan="gioiHan"
            />
        </div>

        <HopThoaiTraSach :phieu="phieuDangChon" @xacNhanTra="xuLyTraSach" />
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import muonSachService from '../../dich-vu/muonSachService';
import HopThoaiTraSach from '../../thanh-phan/HopThoaiTraSach.vue';
import PhanTrangBang from '../../thanh-phan/PhanTrangBang.vue';
import { thongBaoThanhCong, thongBaoLoi } from '../../tien-ich/thongBao';

const danhSachTrangThai = [
    { nhan: 'Tất cả', giaTri: '' },
    { nhan: 'Chờ duyệt', giaTri: 'ChoDuyet' },
    { nhan: 'Đang mượn', giaTri: 'DangMuon' },
    { nhan: 'Quá hạn', giaTri: 'QuaHan' },
    { nhan: 'Đã trả', giaTri: 'DaTra' }
];

const route = useRoute();
const trangThaiLoc = ref(route.query.trangThai || '');
const tuKhoa = ref('');
const danhSach = ref([]);
const trangHienTai = ref(1);
const gioiHan = ref(10);
const danhSachLoc = computed(() => {
    const kw = tuKhoa.value.trim().toLowerCase();
    if (!kw) return danhSach.value;
    return danhSach.value.filter((p) => {
        const hoTen = `${p.maDocGia?.hoLot || ''} ${p.maDocGia?.ten || ''}`;
        return [hoTen, p.maDocGia?.dienThoai, p.maSach?.tenSach, p.maSach?.maSach].some((v) =>
            v?.toLowerCase().includes(kw)
        );
    });
});
const danhSachPhanTrang = computed(() => {
    const batDau = (trangHienTai.value - 1) * gioiHan.value;
    return danhSachLoc.value.slice(batDau, batDau + gioiHan.value);
});
const phieuDangChon = ref(null);

const taiDuLieu = async () => {
    const res = await muonSachService.layTatCa({ trangThai: trangThaiLoc.value || undefined });
    danhSach.value = res.duLieu;
};

const duyet = async (id) => {
    try {
        const res = await muonSachService.duyetPhieu(id);
        thongBaoThanhCong(res.thongBao);
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const tuChoi = async (id) => {
    try {
        const res = await muonSachService.tuChoiPhieu(id);
        thongBaoThanhCong(res.thongBao);
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const xuLyTraSach = async ({ id, tinhTrangTra }) => {
    try {
        const res = await muonSachService.xacNhanTra(id, tinhTrangTra);
        thongBaoThanhCong(res.thongBao);
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const dinhDangNgay = (d) => new Date(d).toLocaleDateString('vi-VN');
const dinhDangTien = (so) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(so || 0);
const mauTrangThai = (tt) => {
    const map = {
        ChoDuyet: 'bg-warning text-dark',
        DangMuon: 'bg-primary',
        QuaHan: 'bg-danger',
        DaTra: 'bg-success',
        MatSach: 'bg-dark',
        TuChoi: 'bg-secondary',
        DaHuy: 'bg-secondary'
    };
    return map[tt] || 'bg-secondary';
};

onMounted(taiDuLieu);
</script>
