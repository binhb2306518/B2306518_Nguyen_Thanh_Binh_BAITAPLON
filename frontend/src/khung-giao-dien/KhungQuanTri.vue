<template>
    <div class="d-flex min-vh-100">
        <!-- Sidebar Quan Tri -->
        <aside class="sidebar-quan-tri text-white p-3 d-flex flex-column">
            <div class="d-flex align-items-center gap-2 pb-3 mb-3 border-bottom border-white border-opacity-25">
                <img src="@/Anh/logo.png" alt="Logo" class="object-fit-cover bg-white p-1" style="width: 48px; height: 34px; border-radius: 50%;" />
                <div>
                    <div class="fw-bold lh-1">Thanh Bình</div>
                    <div class="small text-white-50 mt-1">Personal Library</div>
                </div>
            </div>

            <div class="small text-white-50 fw-bold px-2 mb-2" style="font-size: 0.72rem; letter-spacing: 0.06em;">
                CHỨC NĂNG HỆ THỐNG
            </div>

            <ul class="nav nav-pills flex-column gap-1 flex-grow-1">
                <li class="nav-item">
                    <router-link to="/quan-tri/tong-quan" class="nav-link" active-class="active">
                        <i class="bi bi-speedometer2 me-2"></i> Tổng quan
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/quan-tri/muon-tra" class="nav-link" active-class="active">
                        <i class="bi bi-arrow-left-right me-2"></i> Quản lý Mượn - Trả
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/quan-tri/sach" class="nav-link" active-class="active">
                        <i class="bi bi-book me-2"></i> Quản lý Sách
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/quan-tri/nha-xuat-ban" class="nav-link" active-class="active">
                        <i class="bi bi-building me-2"></i> Nhà xuất bản
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/quan-tri/doc-gia" class="nav-link" active-class="active">
                        <i class="bi bi-people me-2"></i> Quản lý Độc giả
                    </router-link>
                </li>
                <li class="nav-item" v-if="xacThuc.laAdmin">
                    <router-link to="/quan-tri/nhan-vien" class="nav-link" active-class="active">
                        <i class="bi bi-person-badge me-2"></i> Quản lý Nhân viên
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/quan-tri/ho-so" class="nav-link" active-class="active">
                        <i class="bi bi-person-circle me-2"></i> Hồ sơ cá nhân
                    </router-link>
                </li>
            </ul>
        </aside>

        <!-- Noi dung chinh -->
        <div class="flex-grow-1 d-flex flex-column overflow-hidden">
            <header class="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center">
                <div class="small text-phu">
                    <i class="bi bi-calendar3 me-1 text-chinh"></i> Hệ thống quản trị thư viện trực tuyến
                </div>
                <div class="d-flex align-items-center gap-2">
                    <img
                        v-if="xacThuc.nguoiDung?.avatar"
                        :src="xacThuc.nguoiDung.avatar"
                        alt="Avatar"
                        class="rounded-circle object-fit-cover border"
                        style="width: 30px; height: 30px;"
                    />
                    <span class="fw-semibold text-chinh small">{{ xacThuc.nguoiDung?.hoTenNV }}</span>
                    <span class="badge" :class="xacThuc.laAdmin ? 'bg-danger' : 'bg-chinh'">
                        {{ xacThuc.nguoiDung?.chucVu === 'Admin' ? 'Quản trị viên' : 'Thủ thư' }}
                    </span>
                </div>
            </header>

            <main class="flex-grow-1 p-4 overflow-auto">
                <router-view v-slot="{ Component }">
                    <transition name="fade-slide" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </main>

            <footer class="bg-white border-top px-4 py-4 small text-phu d-flex justify-content-between align-items-center">
                <span>© 2026 <strong>Thanh Bình – Personal Library</strong> — Nguyễn Thanh Bình_B2306518</span>
                <span>Phát triển ứng dụng web - CT449</span>
            </footer>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useXacThucStore } from '../kho-luu-tru/xacThucStore';

const router = useRouter();
const xacThuc = useXacThucStore();

const dangXuat = () => {
    xacThuc.dangXuat();
    router.push('/quan-tri/dang-nhap');
};
</script>
