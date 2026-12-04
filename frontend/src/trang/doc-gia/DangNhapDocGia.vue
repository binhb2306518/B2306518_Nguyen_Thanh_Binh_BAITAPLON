<template>
    <div class="min-vh-100 row g-0">
        <!-- Ben trai: Gioi thieu Thu Vien So -->
        <div
            class="col-lg-6 d-none d-lg-flex flex-column justify-content-between p-5 text-white"
            style="background: linear-gradient(145deg, #0F4C5C 0%, #1B6B7A 55%, #0A3642 100%);"
        >
            <router-link to="/" class="d-flex align-items-center gap-2 text-white text-decoration-none">
                <img src="@/Anh/logo.png" alt="Logo" class="object-fit-cover bg-white p-1" style="width: 52px; height: 36px; border-radius: 50%;" />
                <div>
                    <div class="fw-bold fs-5 lh-1">Thanh Bình</div>
                    <div class="small text-white-50">PERSONAL LIBRARY</div>
                </div>
            </router-link>

            <div>
                <span class="badge bg-warning text-dark rounded-pill px-3 py-2 mb-3 fw-bold">
                    <i class="bi bi-stars me-1"></i> DÀNH CHO ĐỘC GIẢ
                </span>
                <h1 class="fw-bold display-5 mb-3">Khám Phá Tri Thức Không Giới Hạn</h1>
                <p class="text-white-50 fs-6 mb-4" style="max-width: 480px;">
                    Đăng ký thẻ thư viện trực tuyến miễn phí để đặt mượn sách 24/7, gia hạn online và tích lũy điểm uy tín lên hạng VIP.
                </p>
                <div class="d-grid gap-2 small text-white-50">
                    <div><i class="bi bi-check-circle-fill text-warning me-2"></i>Mượn tối đa 5 cuốn (Thường) / 10 cuốn (VIP)</div>
                    <div><i class="bi bi-check-circle-fill text-warning me-2"></i>Gia hạn thêm 7 ngày chỉ với 1 chạm</div>
                    <div><i class="bi bi-check-circle-fill text-warning me-2"></i>Theo dõi hạn trả và điểm uy tín minh bạch</div>
                </div>
            </div>

            <div class="small text-white-50">© 2026 Thanh Bình Personal Library</div>
        </div>

        <!-- Ben phai: Form Dang nhap / Dang ky -->
        <div class="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5 bg-light">
            <div class="card auth-card p-4 p-md-5 w-100" style="max-width: 460px;">
                <div class="mb-4">
                    <h3 class="fw-bold text-chinh mb-1">
                        {{ cheDoDangKy ? 'Đăng ký thẻ Độc giả' : 'Đăng nhập' }}
                    </h3>
                    <p class="small text-phu mb-0">
                        {{ cheDoDangKy ? 'Điền thông tin để tạo tài khoản mới' : 'Chào mừng bạn quay trở lại thư viện' }}
                    </p>
                </div>

                <form @submit.prevent="xuLyAuth" novalidate>
                    <template v-if="cheDoDangKy">
                        <div class="row g-2 mb-3">
                            <div class="col-7">
                                <label class="form-label small fw-semibold">Họ và tên đệm *</label>
                                <input v-model="form.hoLot" class="form-control" :class="{ 'is-invalid': loi.hoLot }" placeholder="Nguyễn Thanh" />
                                <div v-if="loi.hoLot" class="invalid-feedback">{{ loi.hoLot }}</div>
                            </div>
                            <div class="col-5">
                                <label class="form-label small fw-semibold">Tên *</label>
                                <input v-model="form.ten" class="form-control" :class="{ 'is-invalid': loi.ten }" placeholder="Bình" />
                                <div v-if="loi.ten" class="invalid-feedback">{{ loi.ten }}</div>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-semibold">Địa chỉ *</label>
                            <input v-model="form.diaChi" class="form-control" :class="{ 'is-invalid': loi.diaChi }" placeholder="Ninh Kiều, Cần Thơ" />
                            <div v-if="loi.diaChi" class="invalid-feedback">{{ loi.diaChi }}</div>
                        </div>
                    </template>

                    <div class="mb-3">
                        <label class="form-label small fw-semibold">Số điện thoại *</label>
                        <input v-model="form.dienThoai" class="form-control" :class="{ 'is-invalid': loi.dienThoai }" placeholder="09xxxxxxxx" />
                        <div v-if="loi.dienThoai" class="invalid-feedback">{{ loi.dienThoai }}</div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label small fw-semibold">Mật khẩu *</label>
                        <OInputMatKhau v-model="form.password" :isInvalid="Boolean(loi.password)" />
                        <div v-if="loi.password" class="text-danger small mt-1">{{ loi.password }}</div>
                    </div>

                    <div v-if="cheDoDangKy" class="mb-4">
                        <label class="form-label small fw-semibold">Xác nhận mật khẩu *</label>
                        <OInputMatKhau v-model="form.xacNhanPassword" :isInvalid="Boolean(loi.xacNhanPassword)" />
                        <div v-if="loi.xacNhanPassword" class="text-danger small mt-1">{{ loi.xacNhanPassword }}</div>
                    </div>

                    <button type="submit" class="btn btn-nhan w-100 py-2 fs-6">
                        {{ cheDoDangKy ? 'Tạo tài khoản Độc giả' : 'Đăng nhập ngay' }}
                    </button>
                </form>

                <div class="text-center mt-4 small">
                    <span class="text-phu">
                        {{ cheDoDangKy ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? ' }}
                    </span>
                    <a
                        href="#"
                        class="text-chinh fw-bold text-decoration-none"
                        @click.prevent="cheDoDangKy = !cheDoDangKy"
                    >
                        {{ cheDoDangKy ? 'Đăng nhập ngay' : 'Đăng ký ngay' }}
                    </a>
                </div>

                <div class="text-center mt-2 small">
                    <router-link to="/" class="text-phu text-decoration-none">
                        ← Quay lại Trang chủ
                    </router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useXacThucStore } from '../../kho-luu-tru/xacThucStore';
import { thongBaoThanhCong, thongBaoLoi } from '../../tien-ich/thongBao';
import { kiemTraDangKyDocGia } from '../../tien-ich/kiemTraForm';
import OInputMatKhau from '../../thanh-phan/OInputMatKhau.vue';

const router = useRouter();
const xacThuc = useXacThucStore();

const cheDoDangKy = ref(false);
const loi = ref({});
const form = reactive({
    hoLot: '',
    ten: '',
    diaChi: '',
    dienThoai: '',
    password: '',
    xacNhanPassword: ''
});

const xuLyAuth = async () => {
    loi.value = {};
    if (cheDoDangKy.value) {
        const ketQuaLoi = kiemTraDangKyDocGia(form);
        if (Object.keys(ketQuaLoi).length > 0) {
            loi.value = ketQuaLoi;
            return;
        }
    }
    try {
        if (cheDoDangKy.value) {
            await xacThuc.dangKyDocGia(form);
            thongBaoThanhCong('Đăng ký tài khoản thành công!');
        } else {
            await xacThuc.dangNhapDocGia({ dienThoai: form.dienThoai.trim(), password: form.password });
            thongBaoThanhCong('Đăng nhập thành công!');
        }
        router.push('/');
    } catch (err) {
        thongBaoLoi(err.message);
    }
};
</script>
