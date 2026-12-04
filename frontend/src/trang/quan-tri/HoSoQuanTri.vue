<template>
    <div v-if="xacThuc.nguoiDung">
        <h3 class="fw-bold text-chinh mb-4">
            <i class="bi bi-person-badge-fill me-2 text-nhan"></i> Hồ Sơ Quản Trị Viên
        </h3>

        <div class="row g-4">
            <!-- Khung ben trai: The nhan vien + Form cap nhat thong tin -->
            <div class="col-lg-7">
                <div
                    class="card border-0 p-4 text-white shadow mb-4"
                    style="background: linear-gradient(145deg, #0F4C5C 0%, #0A3642 100%);"
                >
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-3">
                            <label class="position-relative flex-shrink-0" style="cursor: pointer;" title="Bấm để đổi ảnh đại diện">
                                <img
                                    v-if="form.avatar || xacThuc.nguoiDung.avatar"
                                    :src="form.avatar || xacThuc.nguoiDung.avatar"
                                    alt="Avatar"
                                    class="rounded-circle object-fit-cover shadow border border-2 border-warning"
                                    style="width: 60px; height: 60px;"
                                />
                                <div
                                    v-else
                                    class="rounded-circle bg-warning text-dark d-flex align-items-center justify-content-center fw-bold shadow"
                                    style="width: 60px; height: 60px; font-size: 1.4rem;"
                                >
                                    {{ chuCaiDau }}
                                </div>
                                <span
                                    class="position-absolute bottom-0 end-0 bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                                    style="width: 22px; height: 22px; font-size: 0.65rem;"
                                >
                                    <i class="fa-solid fa-camera"></i>
                                </span>
                                <input type="file" accept="image/*" class="d-none" @change="chonAvatar" />
                            </label>
                            <div>
                                <h5 class="fw-bold mb-1">{{ xacThuc.nguoiDung.hoTenNV }}</h5>
                                <div class="small text-white-50">
                                    MSNV: <strong class="text-white">{{ xacThuc.nguoiDung.msnv }}</strong> •
                                    <span class="badge rounded-pill ms-1" :class="xacThuc.laAdmin ? 'bg-danger' : 'bg-warning text-dark'">
                                        {{ xacThuc.nguoiDung.chucVu }}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <button class="btn btn-danger btn-sm" @click="dangXuat">
                            <i class="bi bi-box-arrow-right me-1"></i> Đăng xuất
                        </button>
                    </div>
                </div>

                <div class="card p-4">
                    <h5 class="fw-bold text-chinh mb-3">Thông tin cá nhân</h5>
                    <form @submit.prevent="luuHoSo" class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label small fw-semibold">
                                Mã nhân viên (MSNV) <i class="bi bi-lock-fill text-phu ms-1"></i>
                            </label>
                            <input :value="xacThuc.nguoiDung.msnv" class="form-control bg-light text-phu" disabled />
                            <div class="form-text" style="font-size: 0.72rem;">Thông tin quản lý bởi Quản trị viên</div>
                        </div>

                        <div class="col-md-6">
                            <label class="form-label small fw-semibold">
                                Chức vụ <i class="bi bi-lock-fill text-phu ms-1"></i>
                            </label>
                            <input :value="xacThuc.nguoiDung.chucVu" class="form-control bg-light text-phu" disabled />
                            <div class="form-text" style="font-size: 0.72rem;">Thông tin quản lý bởi Quản trị viên</div>
                        </div>

                        <div class="col-12">
                            <label class="form-label small fw-semibold">
                                Họ và tên
                                <i v-if="!xacThuc.laAdmin" class="bi bi-lock-fill text-phu ms-1"></i>
                            </label>
                            <input
                                v-model="form.hoTenNV"
                                class="form-control"
                                :class="{ 'bg-light text-phu': !xacThuc.laAdmin }"
                                :disabled="!xacThuc.laAdmin"
                                required
                            />
                            <div v-if="!xacThuc.laAdmin" class="form-text" style="font-size: 0.72rem;">
                                Thông tin quản lý bởi Quản trị viên
                            </div>
                        </div>

                        <div class="col-md-6">
                            <label class="form-label small fw-semibold">Số điện thoại</label>
                            <input v-model="form.soDienThoai" class="form-control" placeholder="09xxxxxxxx" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label small fw-semibold">Địa chỉ</label>
                            <input v-model="form.diaChi" class="form-control" placeholder="Ninh Kiều, Cần Thơ" />
                        </div>

                        <div class="col-12">
                            <button type="submit" class="btn btn-chinh">
                                <i class="bi bi-check-lg me-1"></i> Lưu thông tin
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Khung ben phai: Form Doi mat khau -->
            <div class="col-lg-5">
                <div class="card p-4">
                    <h5 class="fw-bold text-chinh mb-3">
                        <i class="bi bi-key-fill me-2 text-nhan"></i> Đổi mật khẩu
                    </h5>
                    <form @submit.prevent="doiMatKhau" class="d-grid gap-3">
                        <div>
                            <label class="form-label small fw-semibold">Mật khẩu hiện tại *</label>
                            <OInputMatKhau v-model="matKhau.matKhauCu" required />
                        </div>
                        <div>
                            <label class="form-label small fw-semibold">Mật khẩu mới *</label>
                            <OInputMatKhau v-model="matKhau.matKhauMoi" required />
                        </div>
                        <div>
                            <label class="form-label small fw-semibold">Xác nhận mật khẩu mới *</label>
                            <OInputMatKhau v-model="matKhau.xacNhanMatKhauMoi" required />
                        </div>
                        <button type="submit" class="btn btn-nhan">
                            <i class="bi bi-shield-check me-1"></i> Cập nhật mật khẩu
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useXacThucStore } from '../../kho-luu-tru/xacThucStore';
import nhanVienService from '../../dich-vu/nhanVienService';
import { thongBaoThanhCong, thongBaoLoi } from '../../tien-ich/thongBao';
import { docAnhUpload } from '../../tien-ich/xuLyAnh';
import OInputMatKhau from '../../thanh-phan/OInputMatKhau.vue';

const chonAvatar = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
        form.avatar = await docAnhUpload(file, 300, 300);
        await luuHoSo();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const router = useRouter();
const xacThuc = useXacThucStore();

const chuCaiDau = computed(() => (xacThuc.nguoiDung?.hoTenNV || 'N').charAt(0).toUpperCase());

const form = reactive({
    hoTenNV: xacThuc.nguoiDung?.hoTenNV || '',
    soDienThoai: xacThuc.nguoiDung?.soDienThoai || '',
    diaChi: xacThuc.nguoiDung?.diaChi || '',
    avatar: xacThuc.nguoiDung?.avatar || ''
});

const matKhau = reactive({
    matKhauCu: '',
    matKhauMoi: '',
    xacNhanMatKhauMoi: ''
});

const luuHoSo = async () => {
    try {
        await nhanVienService.capNhatHoSoCaNhan(form);
        await xacThuc.taiLaiThongTin();
        thongBaoThanhCong('Cập nhật hồ sơ thành công!');
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const doiMatKhau = async () => {
    if (matKhau.matKhauMoi !== matKhau.xacNhanMatKhauMoi) {
        thongBaoLoi('Mật khẩu xác nhận không khớp.');
        return;
    }
    try {
        await nhanVienService.doiMatKhau({
            matKhauCu: matKhau.matKhauCu,
            matKhauMoi: matKhau.matKhauMoi
        });
        matKhau.matKhauCu = '';
        matKhau.matKhauMoi = '';
        matKhau.xacNhanMatKhauMoi = '';
        thongBaoThanhCong('Đổi mật khẩu thành công!');
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const dangXuat = () => {
    xacThuc.dangXuat();
    thongBaoThanhCong('Đã đăng xuất.');
    router.push('/quan-tri/dang-nhap');
};
</script>
