<template>
    <div class="d-flex flex-column min-vh-100">
        <!-- Header hop nhat 1 tang duy nhat -->
        <header class="navbar navbar-expand-xl navbar-dark py-2 sticky-top shadow-sm" style="background: linear-gradient(90deg, #0F4C5C 0%, #092E38 100%);">
            <div class="container gap-2">
                <!-- Brand -->
                <router-link class="navbar-brand fw-bold d-flex align-items-center gap-2 text-decoration-none me-2" to="/">
                    <img src="@/Anh/logo.png" alt="Logo" class="object-fit-cover bg-white p-1" style="width: 48px; height: 34px; border-radius: 50%;" />
                    <div class="d-none d-sm-block">
                        <div class="lh-1 fs-6 text-white fw-bold">Thanh Bình</div>
                        <div class="text-white-50" style="font-size: 0.65rem; letter-spacing: 0.06em;">PERSONAL LIBRARY</div>
                    </div>
                </router-link>

                <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#menuDocGia">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="menuDocGia">
                    <!-- Menu dieu huong -->
                    <ul class="navbar-nav me-auto gap-1 my-2 my-xl-0">
                        <li class="nav-item">
                            <router-link class="nav-link nav-link-thu-vien fw-semibold px-3 text-nowrap" exact-active-class="dang-chon-tab" to="/">
                                <i class="bi bi-house-door me-1"></i> Trang chủ
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link nav-link-thu-vien fw-semibold px-3 text-nowrap" active-class="dang-chon-tab" to="/kho-sach">
                                <i class="bi bi-bookshelf me-1"></i> Kho sách
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link nav-link-thu-vien fw-semibold px-3 text-nowrap" active-class="dang-chon-tab" to="/sach-yeu-thich">
                                <i class="bi bi-heart me-1"></i> Yêu thích
                                <span v-if="yeuThich.soLuong > 0" class="badge bg-danger rounded-pill ms-1">{{ yeuThich.soLuong }}</span>
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link nav-link-thu-vien fw-semibold px-3 text-nowrap" active-class="dang-chon-tab" to="/lich-su">
                                <i class="bi bi-clock-history me-1"></i> Lịch sử
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link nav-link-thu-vien fw-semibold px-3 text-nowrap" active-class="dang-chon-tab" to="/noi-quy">
                                <i class="bi bi-file-earmark-ruled me-1"></i> Nội quy
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link nav-link-thu-vien fw-semibold px-3 text-nowrap" active-class="dang-chon-tab" to="/lien-he">
                                <i class="bi bi-envelope-paper me-1"></i> Liên hệ
                            </router-link>
                        </li>
                    </ul>

                    <!-- Tui sach + Tai khoan -->
                    <div class="d-flex align-items-center gap-2">
                        <router-link to="/tui-sach" class="btn btn-nhan btn-sm position-relative d-flex align-items-center gap-1 rounded-pill px-3 text-nowrap">
                            <i class="bi bi-bag-heart-fill"></i>
                            <span>Túi sách</span>
                            <span v-if="tuiSach.soLuong > 0" class="badge rounded-pill bg-danger badge-nay">
                                {{ tuiSach.soLuong }}
                            </span>
                        </router-link>

                        <!-- User Avatar + VIP/Thuong + Diem uy tin (bam vao den thang Trang ca nhan) -->
                        <router-link
                            v-if="xacThuc.laDocGia"
                            to="/ho-so"
                            class="btn btn-light border rounded-pill py-1 px-2 d-flex align-items-center gap-2 text-decoration-none"
                            title="Trang cá nhân"
                        >
                            <img
                                v-if="xacThuc.nguoiDung.avatar"
                                :src="xacThuc.nguoiDung.avatar"
                                alt="Avatar"
                                class="rounded-circle object-fit-cover flex-shrink-0"
                                :class="xacThuc.nguoiDung.loaiDocGia === 'VIP' ? 'border border-2 border-warning' : 'border border-2 border-primary'"
                                style="width: 32px; height: 32px;"
                            />
                            <div
                                v-else
                                class="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                                :class="xacThuc.nguoiDung.loaiDocGia === 'VIP' ? 'bg-warning border border-2 border-warning' : 'bg-chinh'"
                                style="width: 32px; height: 32px; font-size: 0.8rem;"
                            >
                                {{ chuCaiDau }}
                            </div>
                            <div class="text-start d-none d-md-block lh-1 pe-1">
                                <div class="fw-bold text-chinh small">{{ xacThuc.nguoiDung.ten }}</div>
                                <div class="d-flex align-items-center gap-1 mt-1" style="font-size: 0.7rem;">
                                    <span class="badge rounded-pill" :class="xacThuc.nguoiDung.loaiDocGia === 'VIP' ? 'badge-vip' : 'bg-secondary'">
                                        {{ xacThuc.nguoiDung.loaiDocGia }}
                                    </span>
                                    <span class="text-nhan fw-bold">{{ xacThuc.nguoiDung.diemUyTin }}đ</span>
                                </div>
                            </div>
                        </router-link>

                        <router-link
                            v-else
                            to="/dang-nhap"
                            class="btn btn-outline-light btn-sm rounded-pill px-3"
                        >
                            <i class="bi bi-person-circle me-1"></i> Đăng nhập
                        </router-link>
                    </div>
                </div>
            </div>
        </header>

        <main class="flex-grow-1">
            <router-view v-slot="{ Component }">
                <transition name="fade-slide" mode="out-in">
                    <component :is="Component" />
                </transition>
            </router-view>
        </main>

        <footer class="text-white mt-5" style="background: linear-gradient(180deg, #0F4C5C 0%, #092E38 100%);">
            <div class="container py-5">
                <div class="row g-4 small">
                    <div class="col-md-4">
                        <h6 class="fw-bold text-uppercase mb-3 text-warning">Thanh Bình – Personal Library</h6>
                        <ul class="list-unstyled d-grid gap-2 text-white-50 mb-0">
                            <li><i class="bi bi-geo-alt-fill text-warning me-2"></i>Khu II, Đường 3/2, Xuân Khánh, Cần Thơ</li>
                            <li><i class="bi bi-telephone-fill text-warning me-2"></i>0354 496 983</li>
                            <li><i class="bi bi-envelope-fill text-warning me-2"></i>binhb2306518@student.ctu.edu.vn</li>
                        </ul>
                    </div>
                    <div class="col-md-4">
                        <h6 class="fw-bold text-uppercase mb-3 text-warning">Giờ Mở Cửa</h6>
                        <ul class="list-unstyled d-grid gap-2 text-white-50 mb-0">
                            <li>Thứ 2 – Thứ 6: 07:30 – 17:00</li>
                            <li>Thứ 7: 08:00 – 11:30</li>
                            <li>Chủ Nhật & Ngày Lễ: Nghỉ</li>
                        </ul>
                    </div>
                    <div class="col-md-4">
                        <h6 class="fw-bold text-uppercase mb-3 text-warning">Liên Kết Nhanh</h6>
                        <ul class="list-unstyled d-grid gap-2 mb-0">
                            <li><router-link to="/kho-sach" class="text-white-50 text-decoration-none">Kho sách thư viện</router-link></li>
                            <li><router-link to="/lich-su" class="text-white-50 text-decoration-none">Tra cứu phiếu mượn</router-link></li>
                            <li><router-link to="/noi-quy" class="text-white-50 text-decoration-none">Quy định mượn trả</router-link></li>
                            <li><router-link to="/lien-he" class="text-white-50 text-decoration-none">Liên hệ hỗ trợ</router-link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div class="border-top border-white border-opacity-10 py-3" style="background: rgba(0, 0, 0, 0.18);">
                <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-white-50">
                    <span>© 2026 <strong>Thanh Bình – Personal Library</strong> • Nguyễn Thanh Bình (B2306518) • CT449</span>
                    <router-link to="/quan-tri/dang-nhap" class="text-white-50 text-decoration-none">
                        <i class="bi bi-shield-lock me-1 text-warning"></i> Quản trị hệ thống
                    </router-link>
                </div>
            </div>
        </footer>

        <!-- Modal Dang Nhap / Dang Ky Doc Gia -->
        <div class="modal fade" id="modalDangNhap" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header border-0 pb-0 px-4 pt-4">
                        <div>
                            <h5 class="modal-title fw-bold text-chinh">
                                {{ cheDoDangKy ? 'Đăng ký thẻ Độc giả' : 'Chào mừng trở lại' }}
                            </h5>
                            <p class="small text-phu mb-0">
                                {{ cheDoDangKy ? 'Tạo tài khoản miễn phí để đặt mượn sách online' : 'Đăng nhập bằng số điện thoại đã đăng ký' }}
                            </p>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" id="nutDongModalAuth"></button>
                    </div>
                    <div class="modal-body p-4">
                        <form @submit.prevent="xuLyAuth">
                            <template v-if="cheDoDangKy">
                                <div class="row g-2 mb-2">
                                    <div class="col-7">
                                        <label class="form-label small fw-semibold">Họ và tên đệm *</label>
                                        <input v-model="form.hoLot" class="form-control" placeholder="Nguyễn Thanh" required />
                                    </div>
                                    <div class="col-5">
                                        <label class="form-label small fw-semibold">Tên *</label>
                                        <input v-model="form.ten" class="form-control" placeholder="Bình" required />
                                    </div>
                                </div>
                                <div class="mb-2">
                                    <label class="form-label small fw-semibold">Địa chỉ</label>
                                    <input v-model="form.diaChi" class="form-control" placeholder="Ninh Kiều, Cần Thơ" />
                                </div>
                            </template>
                            <div class="mb-2">
                                <label class="form-label small fw-semibold">Số điện thoại *</label>
                                <input v-model="form.dienThoai" class="form-control" placeholder="09xxxxxxxx" required />
                            </div>
                            <div class="mb-4">
                                <label class="form-label small fw-semibold">Mật khẩu *</label>
                                <input v-model="form.password" type="password" class="form-control" placeholder="••••••••" required />
                            </div>
                            <button type="submit" class="btn btn-chinh w-100 py-2">
                                {{ cheDoDangKy ? 'Tạo tài khoản Độc giả' : 'Đăng nhập ngay' }}
                            </button>
                        </form>
                        <div class="text-center mt-3 small">
                            <a href="#" class="text-chinh fw-semibold text-decoration-none" @click.prevent="cheDoDangKy = !cheDoDangKy">
                                {{ cheDoDangKy ? 'Đã có tài khoản? Đăng nhập ngay' : 'Chưa có thẻ thư viện? Đăng ký miễn phí' }}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useXacThucStore } from '../kho-luu-tru/xacThucStore';
import { useTuiSachStore } from '../kho-luu-tru/tuiSachStore';
import { useYeuThichStore } from '../kho-luu-tru/yeuThichStore';
import { thongBaoThanhCong, thongBaoLoi } from '../tien-ich/thongBao';

const router = useRouter();
const xacThuc = useXacThucStore();
const tuiSach = useTuiSachStore();
const yeuThich = useYeuThichStore();

const tuKhoaHeader = ref('');
const cheDoDangKy = ref(false);
const form = reactive({
    hoLot: '',
    ten: '',
    diaChi: '',
    dienThoai: '',
    password: ''
});

const chuCaiDau = computed(() => {
    const ten = xacThuc.nguoiDung?.ten || 'DG';
    return ten.charAt(0).toUpperCase();
});

const timKiemNhanh = () => {
    router.push({ path: '/kho-sach', query: tuKhoaHeader.value ? { tuKhoa: tuKhoaHeader.value } : {} });
};

const xuLyAuth = async () => {
    try {
        if (cheDoDangKy.value) {
            await xacThuc.dangKyDocGia(form);
            thongBaoThanhCong('Đăng ký tài khoản thành công!');
        } else {
            await xacThuc.dangNhapDocGia({ dienThoai: form.dienThoai, password: form.password });
            thongBaoThanhCong('Đăng nhập thành công!');
        }
        document.getElementById('nutDongModalAuth')?.click();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const dangXuat = () => {
    xacThuc.dangXuat();
    thongBaoThanhCong('Đã đăng xuất.');
    router.push('/');
};
</script>
