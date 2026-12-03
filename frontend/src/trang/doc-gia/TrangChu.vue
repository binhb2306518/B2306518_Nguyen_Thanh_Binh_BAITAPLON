<template>
    <div class="py-4">
        <div class="container">
            <!-- 3 Anh Banner Luot Qua (Carousel) -->
            <div id="bannerThuVien" class="carousel slide mb-4 rounded-4 overflow-hidden shadow-sm" data-bs-ride="carousel" data-bs-interval="4000">
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#bannerThuVien" data-bs-slide-to="0" class="active"></button>
                    <button type="button" data-bs-target="#bannerThuVien" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#bannerThuVien" data-bs-slide-to="2"></button>
                </div>
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <div
                            class="p-4 p-md-5 text-white d-flex align-items-center"
                            style="min-height: 360px; background: linear-gradient(90deg, rgba(15, 76, 92, 0.92) 0%, rgba(15, 76, 92, 0.55) 100%), url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80') center/cover no-repeat;"
                        >
                            <div class="col-lg-8">
                                <span class="badge bg-warning text-dark rounded-pill px-3 py-2 mb-2 fw-bold">THANH BÌNH PERSONAL LIBRARY</span>
                                <h2 class="fw-bold display-6 mb-2">Đọc Sách Mọi Lúc, Quản Lý Dễ Dàng</h2>
                                <p class="text-white-50 mb-3">Đặt lịch mượn trực tuyến qua Túi sách, gia hạn nhanh chóng và tích lũy điểm uy tín.</p>
                                <router-link to="/kho-sach" class="btn btn-nhan px-4">Khám phá Kho sách</router-link>
                            </div>
                        </div>
                    </div>
                    <div class="carousel-item">
                        <div
                            class="p-4 p-md-5 text-white d-flex align-items-center"
                            style="min-height: 360px; background: linear-gradient(90deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 76, 92, 0.55) 100%), url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80') center/cover no-repeat;"
                        >
                            <div class="col-lg-8">
                                <span class="badge badge-vip rounded-pill px-3 py-2 mb-2">ĐẶC QUYỀN HẠNG VIP</span>
                                <h2 class="fw-bold display-6 mb-2">Mượn Tối Đa 10 Cuốn / 30 Ngày</h2>
                                <p class="text-white-50 mb-3">Trả sách đúng hạn để nhận +10 điểm uy tín mỗi lần. Đạt 100 điểm tự động nâng hạng VIP!</p>
                                <router-link to="/noi-quy" class="btn btn-outline-light px-4">Xem Nội quy & Quyền lợi</router-link>
                            </div>
                        </div>
                    </div>
                    <div class="carousel-item">
                        <div
                            class="p-4 p-md-5 text-white d-flex align-items-center"
                            style="min-height: 360px; background: linear-gradient(90deg, rgba(10, 54, 66, 0.92) 0%, rgba(227, 139, 41, 0.5) 100%), url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80') center/cover no-repeat;"
                        >
                            <div class="col-lg-8">
                                <span class="badge bg-light text-dark rounded-pill px-3 py-2 mb-2 fw-bold">GIA HẠN ONLINE</span>
                                <h2 class="fw-bold display-6 mb-2">Gia Hạn Thêm 7 Ngày Chỉ 1 Chạm</h2>
                                <p class="text-white-50 mb-3">Chưa đọc xong? Gia hạn trực tiếp trên trang Lịch sử mượn trả trước khi hết hạn.</p>
                                <router-link to="/lich-su" class="btn btn-light text-chinh fw-bold px-4">Kiểm tra Lịch sử</router-link>
                            </div>
                        </div>
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#bannerThuVien" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon"></span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#bannerThuVien" data-bs-slide="next">
                    <span class="carousel-control-next-icon"></span>
                </button>
            </div>

            <!-- 4 Diem noi bat dich vu -->
            <div class="row g-3 mb-4" data-aos="fade-up">
                <div class="col-6 col-md-3">
                    <div class="card p-3 h-100 d-flex flex-row align-items-center gap-3">
                        <span class="kpi-icon bg-primary bg-opacity-10 text-chinh flex-shrink-0"><i class="bi bi-bag-check"></i></span>
                        <div class="small">
                            <div class="fw-bold text-chinh">Đặt mượn 24/7</div>
                            <div class="text-phu">Giữ sách qua Túi mượn</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card p-3 h-100 d-flex flex-row align-items-center gap-3">
                        <span class="kpi-icon bg-warning bg-opacity-10 text-nhan flex-shrink-0"><i class="bi bi-star-fill"></i></span>
                        <div class="small">
                            <div class="fw-bold text-chinh">Nâng hạng VIP</div>
                            <div class="text-phu">Tự động khi đủ 100đ</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card p-3 h-100 d-flex flex-row align-items-center gap-3">
                        <span class="kpi-icon bg-success bg-opacity-10 text-success flex-shrink-0"><i class="bi bi-calendar-plus"></i></span>
                        <div class="small">
                            <div class="fw-bold text-chinh">Gia hạn Online</div>
                            <div class="text-phu">Thêm 7 ngày dễ dàng</div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card p-3 h-100 d-flex flex-row align-items-center gap-3">
                        <span class="kpi-icon bg-info bg-opacity-10 text-chinh flex-shrink-0"><i class="bi bi-shield-check"></i></span>
                        <div class="small">
                            <div class="fw-bold text-chinh">Minh bạch</div>
                            <div class="text-phu">Theo dõi hạn trả rõ ràng</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Thanh tim kiem dat phia tren cac san pham -->
            <div class="card p-3 mb-4">
                <div class="row g-2 align-items-center">
                    <div class="col-md-7">
                        <div class="input-group">
                            <span class="input-group-text bg-light border-end-0"><i class="bi bi-search text-phu"></i></span>
                            <input
                                v-model="tuKhoa"
                                type="text"
                                class="form-control border-start-0"
                                placeholder="Tìm kiếm nhanh theo tên sách, tác giả, mã sách..."
                                @keyup.enter="locTheoNXB(maNXBChon)"
                            />
                            <button class="btn btn-chinh px-4" @click="locTheoNXB(maNXBChon)">Tìm kiếm</button>
                        </div>
                    </div>
                    <div class="col-md-5 text-md-end">
                        <router-link to="/kho-sach" class="btn btn-outline-secondary btn-sm">
                            Bộ lọc nâng cao & Toàn bộ Kho sách →
                        </router-link>
                    </div>
                </div>
            </div>

            <!-- Tieu de danh sach -->
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <span class="nhan-muc-chinh"><i class="bi bi-stars"></i> Sách Mới Tuyển Chọn</span>
                <router-link to="/kho-sach" class="small fw-bold text-chinh text-decoration-none">
                    Xem toàn bộ Kho sách →
                </router-link>
            </div>

            <!-- Skeleton Loading -->
            <div v-if="dangTai" class="row g-4">
                <div v-for="n in 8" :key="n" class="col-6 col-md-4 col-lg-3">
                    <div class="card p-3 h-100">
                        <div class="skeleton-shimmer mb-3" style="height: 230px;"></div>
                        <div class="skeleton-shimmer mb-2" style="height: 18px; width: 85%;"></div>
                        <div class="skeleton-shimmer" style="height: 32px;"></div>
                    </div>
                </div>
            </div>

            <!-- Luoi Sach -->
            <div v-else class="row g-4" v-auto-animate>
                <div v-for="sach in danhSachSach" :key="sach._id" class="col-6 col-md-4 col-lg-3">
                    <TheSach :sach="sach" @themTui="tuiSach.themVaoTui" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import sachService from '../../dich-vu/sachService';
import nhaXuatBanService from '../../dich-vu/nhaXuatBanService';
import { useXacThucStore } from '../../kho-luu-tru/xacThucStore';
import { useTuiSachStore } from '../../kho-luu-tru/tuiSachStore';
import TheSach from '../../thanh-phan/TheSach.vue';

const xacThuc = useXacThucStore();
const tuiSach = useTuiSachStore();

const dangTai = ref(false);
const danhSachSach = ref([]);
const danhSachNXB = ref([]);
const maNXBChon = ref('');
const tuKhoa = ref('');

const locTheoNXB = async (idNXB) => {
    maNXBChon.value = idNXB;
    dangTai.value = true;
    try {
        const res = await sachService.layDanhSach({
            tuKhoa: tuKhoa.value || undefined,
            maNXB: idNXB || undefined,
            trang: 1,
            gioiHan: 8
        });
        danhSachSach.value = res.duLieu;
    } finally {
        dangTai.value = false;
    }
};

onMounted(async () => {
    const [resNXB] = await Promise.all([nhaXuatBanService.layDanhSach(), locTheoNXB('')]);
    danhSachNXB.value = resNXB.duLieu;
});
</script>
