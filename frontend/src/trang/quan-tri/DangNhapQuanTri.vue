<template>
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-chinh p-3">
        <div class="card p-4 p-md-5 shadow-lg" style="width: 100%; max-width: 430px;">
            <div class="text-center mb-4">
                <span class="d-inline-flex align-items-center justify-content-center rounded-4 bg-chinh text-warning mb-3" style="width: 64px; height: 64px;">
                    <i class="bi bi-shield-lock-fill fs-2"></i>
                </span>
                <h4 class="fw-bold text-chinh mb-1">Cổng Quản Trị Thư Viện</h4>
                <p class="small text-phu mb-0">Đăng nhập dành cho Admin & Thủ thư</p>
            </div>
            <form @submit.prevent="xuLyDangNhap">
                <div class="mb-3">
                    <label class="form-label small fw-semibold">Mã số nhân viên (MSNV)</label>
                    <input v-model="form.msnv" class="form-control" placeholder="VD: NV01" required />
                </div>
                <div class="mb-4">
                    <label class="form-label small fw-semibold">Mật khẩu</label>
                    <OInputMatKhau v-model="form.password" required />
                </div>
                <button type="submit" class="btn btn-chinh w-100 py-2">Đăng nhập hệ thống</button>
            </form>
            <div class="text-center mt-3">
                <router-link to="/" class="small text-phu text-decoration-none">
                    <i class="bi bi-arrow-left me-1"></i> Quay lại trang Độc giả
                </router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useXacThucStore } from '../../kho-luu-tru/xacThucStore';
import { thongBaoThanhCong, thongBaoLoi } from '../../tien-ich/thongBao';
import OInputMatKhau from '../../thanh-phan/OInputMatKhau.vue';

const router = useRouter();
const xacThuc = useXacThucStore();
const form = reactive({ msnv: '', password: '' });

const xuLyDangNhap = async () => {
    try {
        await xacThuc.dangNhapNhanVien(form);
        thongBaoThanhCong('Đăng nhập quản trị thành công!');
        router.push('/quan-tri/tong-quan');
    } catch (err) {
        thongBaoLoi(err.message);
    }
};
</script>
