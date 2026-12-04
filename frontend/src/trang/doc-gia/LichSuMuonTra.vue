<template>
    <div class="container py-4">
        <div v-if="!xacThuc.laDocGia" class="card p-5 text-center">
            <i class="bi bi-person-lock fs-1 text-chinh opacity-75"></i>
            <h5 class="fw-bold text-chinh mt-3">Vui lòng đăng nhập</h5>
            <p class="small text-phu mb-3">Bạn cần đăng nhập tài khoản Độc giả để xem lịch sử mượn trả sách.</p>
            <div>
                <router-link to="/dang-nhap" class="btn btn-chinh">
                    Đăng nhập ngay
                </router-link>
            </div>
        </div>

        <template v-else>
        <!-- Tang 1: Header & Quick Stats -->
        <div class="row g-3 align-items-center mb-4">
            <div class="col-lg-5">
                <h3 class="fw-bold text-chinh mb-1">
                    <i class="bi bi-journal-bookmark-fill me-2 text-nhan"></i> Lịch Sử Mượn Trả Sách
                </h3>
                <p class="small text-phu mb-0">Theo dõi tiến độ duyệt, hạn trả và gia hạn trực tuyến</p>
            </div>
            <div class="col-lg-7">
                <div class="row g-2">
                    <div class="col-4">
                        <div class="card p-2 px-3 h-100">
                            <div class="small text-phu" style="font-size: 0.75rem;">Đang giữ</div>
                            <div class="fw-bold text-chinh fs-6">{{ soDangGiu }}/{{ toiDaSach }} cuốn</div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card p-2 px-3 h-100">
                            <div class="small text-phu" style="font-size: 0.75rem;">Chờ duyệt</div>
                            <div class="fw-bold text-nhan fs-6">{{ demTrangThai('ChoDuyet') }} phiếu</div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="card p-2 px-3 h-100">
                            <div class="small text-phu" style="font-size: 0.75rem;">Tổng phí phạt</div>
                            <div class="fw-bold fs-6" :class="tongPhiPhat > 0 ? 'text-danger' : 'text-success'">
                                {{ dinhDangTien(tongPhiPhat) }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tang 2: Thanh loc trang thai dang vien thuoc (6 tabs) -->
        <div class="d-flex flex-wrap gap-2 mb-4">
            <button
                v-for="t in danhSachTab"
                :key="t.ma"
                class="btn btn-sm rounded-pill d-inline-flex align-items-center gap-2"
                :class="tab === t.ma ? 'btn-chinh' : 'bg-white text-chinh border'"
                @click="tab = t.ma"
            >
                <span
                    v-if="t.ma === 'QuaHan' && demTrangThai('QuaHan') > 0"
                    class="rounded-circle bg-danger d-inline-block"
                    style="width: 8px; height: 8px;"
                ></span>
                <span>{{ t.nhan }}</span>
                <span
                    class="badge rounded-pill"
                    :class="tab === t.ma ? 'bg-white text-chinh' : 'bg-light text-phu'"
                >
                    {{ demTab(t.ma) }}
                </span>
            </button>
        </div>

        <!-- Tang 4 (Loading): Skeleton -->
        <div v-if="dangTai" class="d-grid gap-3">
            <div v-for="n in 3" :key="n" class="card p-3">
                <div class="d-flex gap-3 align-items-center">
                    <div class="skeleton-shimmer flex-shrink-0" style="width: 56px; height: 76px;"></div>
                    <div class="flex-grow-1">
                        <div class="skeleton-shimmer mb-2" style="height: 18px; width: 45%;"></div>
                        <div class="skeleton-shimmer" style="height: 14px; width: 30%;"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tang 4 (Empty State) -->
        <div v-else-if="danhSachLoc.length === 0" class="card p-5 text-center text-phu">
            <i class="bi bi-journal-x fs-1 text-chinh opacity-50"></i>
            <p class="mt-2 mb-3">Không có phiếu mượn nào trong mục này.</p>
            <div>
                <router-link to="/kho-sach" class="btn btn-chinh">
                    <i class="bi bi-bookshelf me-1"></i> Khám phá kho sách ngay
                </router-link>
            </div>
        </div>

        <!-- Tang 3: Danh sach the phieu muon ngang -->
        <div v-else class="d-grid gap-3" v-auto-animate>
            <div v-for="p in danhSachLoc" :key="p._id" class="card p-3">
                <div class="row g-3 align-items-center">
                    <!-- Cot trai: Anh bia + Ten sach + Tac gia + Ma phieu -->
                    <div class="col-md-5 d-flex align-items-center gap-3">
                        <router-link :to="`/sach/${p.maSach?._id}`" class="flex-shrink-0">
                            <img
                                :src="chuanHoaAnh(p.maSach?.hinhAnh)"
                                :alt="p.maSach?.tenSach"
                                class="rounded-3 shadow-sm"
                                style="width: 56px; height: 76px; object-fit: cover;"
                            />
                        </router-link>
                        <div class="min-w-0">
                            <router-link :to="`/sach/${p.maSach?._id}`" class="text-decoration-none">
                                <h6 class="fw-bold text-chinh mb-1 text-truncate">{{ p.maSach?.tenSach }}</h6>
                            </router-link>
                            <div class="small text-phu text-truncate">{{ p.maSach?.nguonGoc_TacGia }}</div>
                            <div class="small text-phu" style="font-size: 0.75rem;">
                                Mã phiếu: <strong>#{{ p._id.slice(-6).toUpperCase() }}</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Cot giua: Moc thoi gian & Canh bao -->
                    <div class="col-md-4 small">
                        <div class="text-phu mb-1">
                            <i class="bi bi-calendar-event me-1"></i>
                            {{ dinhDangNgay(p.ngayMuon) }} →
                            <strong>{{ p.ngayTra ? dinhDangNgay(p.ngayTra) : dinhDangNgay(p.hanTra) }}</strong>
                        </div>

                        <div v-if="p.trangThai === 'ChoDuyet'" class="text-warning-emphasis">
                            <i class="bi bi-hourglass-split me-1"></i> Vui lòng nhận sách trước ngày hẹn (tự hủy sau 2 ngày)
                        </div>
                        <div v-else-if="p.trangThai === 'DangMuon'">
                            <span
                                class="badge rounded-pill"
                                :class="tinhConLai(p.hanTra) === 0 ? 'bg-warning text-dark' : 'bg-primary bg-opacity-10 text-primary'"
                            >
                                {{ tinhConLai(p.hanTra) === 0 ? 'Sắp hết hạn hôm nay' : `Còn ${tinhConLai(p.hanTra)} ngày` }}
                            </span>
                        </div>
                        <div v-else-if="p.trangThai === 'QuaHan'" class="text-danger fw-semibold">
                            <i class="bi bi-exclamation-triangle-fill me-1"></i>
                            Trễ {{ Math.abs(tinhConLai(p.hanTra)) }} ngày • Tạm tính phạt: {{ dinhDangTien(tamTinhPhat(p.hanTra)) }}
                        </div>
                        <div v-else-if="p.trangThai === 'DaTra'" class="text-success">
                            <i class="bi bi-check-circle-fill me-1"></i> Đã trả thực tế ({{ p.tienPhat > 0 ? `Phạt ${dinhDangTien(p.tienPhat)}` : '+10 điểm uy tín' }})
                        </div>
                        <div v-else class="text-phu">
                            <i class="bi bi-info-circle me-1"></i>
                            {{ p.trangThai === 'TuChoi' ? 'Thủ thư đã từ chối yêu cầu' : 'Độc giả đã tự hủy phiếu' }}
                        </div>
                    </div>

                    <!-- Cot phai: Nhan trang thai pastel + Nut hanh dong -->
                    <div class="col-md-3 d-flex flex-md-column align-items-center align-items-md-end justify-content-between gap-2">
                        <span class="badge rounded-pill px-3 py-2" :class="mauPastel(p.trangThai)">
                            {{ nhanTrangThai(p.trangThai) }}
                        </span>

                        <div>
                            <button
                                v-if="p.trangThai === 'ChoDuyet'"
                                class="btn btn-outline-danger btn-sm"
                                @click="huyPhieu(p._id)"
                            >
                                Hủy yêu cầu
                            </button>
                            <button
                                v-else-if="p.trangThai === 'DangMuon'"
                                class="btn btn-outline-primary btn-sm"
                                :disabled="p.soLanGiaHan >= toiDaGiaHan || tinhConLai(p.hanTra) < 0"
                                @click="giaHan(p._id)"
                            >
                                Gia hạn +7 ngày
                            </button>
                            <span v-else-if="p.trangThai === 'QuaHan'" class="small text-danger fw-semibold">
                                Trả sách tại quầy
                            </span>
                            <button
                                v-else
                                class="btn btn-nhan btn-sm"
                                @click="muonLai(p.maSach)"
                            >
                                Mượn lại sách này
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </template>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import muonSachService from '../../dich-vu/muonSachService';
import { useXacThucStore } from '../../kho-luu-tru/xacThucStore';
import { useTuiSachStore } from '../../kho-luu-tru/tuiSachStore';
import { thongBaoThanhCong, thongBaoLoi, xacNhanHanhDong } from '../../tien-ich/thongBao';
import { chuanHoaAnh } from '../../tien-ich/xuLyAnh';

const xacThuc = useXacThucStore();
const tuiSach = useTuiSachStore();

const dangTai = ref(false);
const tab = ref('TatCa');
const danhSach = ref([]);

const danhSachTab = [
    { ma: 'TatCa', nhan: 'Tất cả' },
    { ma: 'ChoDuyet', nhan: 'Chờ duyệt' },
    { ma: 'DangMuon', nhan: 'Đang mượn' },
    { ma: 'QuaHan', nhan: 'Quá hạn' },
    { ma: 'DaTra', nhan: 'Đã trả' },
    { ma: 'DaHuy', nhan: 'Đã hủy / Từ chối' }
];

const laVIP = computed(() => xacThuc.nguoiDung?.loaiDocGia === 'VIP');
const toiDaSach = computed(() => (laVIP.value ? 10 : 5));
const toiDaGiaHan = computed(() => (laVIP.value ? 2 : 1));

const soDangGiu = computed(() =>
    danhSach.value.filter((p) => ['ChoDuyet', 'DangMuon'].includes(p.trangThai)).length
);

const tongPhiPhat = computed(() =>
    danhSach.value.reduce((tong, p) => tong + (p.tienPhat || 0), 0)
);

const demTrangThai = (tt) => danhSach.value.filter((p) => p.trangThai === tt).length;

const demTab = (ma) => {
    if (ma === 'TatCa') return danhSach.value.length;
    if (ma === 'DaHuy') return danhSach.value.filter((p) => ['DaHuy', 'TuChoi'].includes(p.trangThai)).length;
    return demTrangThai(ma);
};

const danhSachLoc = computed(() => {
    if (tab.value === 'TatCa') return danhSach.value;
    if (tab.value === 'DaHuy') return danhSach.value.filter((p) => ['DaHuy', 'TuChoi'].includes(p.trangThai));
    return danhSach.value.filter((p) => p.trangThai === tab.value);
});

const tinhConLai = (hanTra) => {
    const h = new Date(hanTra);
    h.setHours(0, 0, 0, 0);
    const homNay = new Date();
    homNay.setHours(0, 0, 0, 0);
    return Math.ceil((h - homNay) / (24 * 60 * 60 * 1000));
};

const tamTinhPhat = (hanTra) => {
    const tre = Math.abs(Math.min(0, tinhConLai(hanTra)));
    const ngayTinh = Math.max(0, tre - (laVIP.value ? 2 : 0));
    return ngayTinh * (laVIP.value ? 1000 : 2000);
};

const taiDuLieu = async () => {
    dangTai.value = true;
    try {
        const res = await muonSachService.layCuaToi();
        danhSach.value = res.duLieu;
    } finally {
        dangTai.value = false;
    }
};

const huyPhieu = async (id) => {
    if (!(await xacNhanHanhDong('Hủy yêu cầu mượn?', 'Bạn sẽ bị trừ 5 điểm uy tín khi hủy phiếu.'))) return;
    try {
        const res = await muonSachService.huyPhieu(id);
        thongBaoThanhCong(res.thongBao);
        await Promise.all([taiDuLieu(), xacThuc.taiLaiThongTin()]);
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const giaHan = async (id) => {
    try {
        const res = await muonSachService.giaHan(id);
        thongBaoThanhCong(res.thongBao);
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const muonLai = (sach) => {
    if (sach) tuiSach.themVaoTui(sach);
};

const dinhDangNgay = (d) => new Date(d).toLocaleDateString('vi-VN');
const dinhDangTien = (so) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(so || 0);

const nhanTrangThai = (tt) => {
    const map = {
        ChoDuyet: 'Chờ duyệt',
        DangMuon: 'Đang mượn',
        QuaHan: 'Quá hạn',
        DaTra: 'Đã trả',
        MatSach: 'Mất sách',
        TuChoi: 'Từ chối',
        DaHuy: 'Đã hủy'
    };
    return map[tt] || tt;
};

const mauPastel = (tt) => {
    const map = {
        ChoDuyet: 'bg-warning bg-opacity-25 text-warning-emphasis',
        DangMuon: 'bg-primary bg-opacity-10 text-primary',
        QuaHan: 'bg-danger bg-opacity-10 text-danger',
        DaTra: 'bg-success bg-opacity-10 text-success',
        MatSach: 'bg-dark bg-opacity-10 text-dark',
        TuChoi: 'bg-secondary bg-opacity-10 text-secondary',
        DaHuy: 'bg-secondary bg-opacity-10 text-secondary'
    };
    return map[tt] || 'bg-secondary bg-opacity-10 text-secondary';
};

onMounted(() => {
    if (xacThuc.laDocGia) taiDuLieu();
});
</script>
