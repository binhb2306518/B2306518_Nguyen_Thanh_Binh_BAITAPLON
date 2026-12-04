<template>
    <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h3 class="fw-bold text-chinh mb-1">
                    <i class="bi bi-heart-fill me-2 text-danger"></i> Sách Yêu Thích ({{ yeuThich.soLuong }})
                </h3>
                <p class="small text-phu mb-0">Danh sách những đầu sách bạn đã đánh dấu để mượn sau</p>
            </div>
            <router-link to="/kho-sach" class="btn btn-outline-secondary btn-sm">
                <i class="bi bi-plus-lg me-1"></i> Tìm thêm sách
            </router-link>
        </div>

        <div v-if="yeuThich.soLuong === 0" class="card p-5 text-center text-phu">
            <i class="bi bi-heartbreak fs-1 opacity-50 text-danger"></i>
            <p class="mt-2 mb-3">Bạn chưa lưu cuốn sách yêu thích nào.</p>
            <div>
                <router-link to="/kho-sach" class="btn btn-chinh">Khám phá kho sách</router-link>
            </div>
        </div>

        <div v-else class="row g-4" v-auto-animate>
            <div v-for="sach in yeuThich.danhSach" :key="sach._id" class="col-6 col-md-4 col-lg-3">
                <TheSach :sach="sach" @themTui="tuiSach.themVaoTui" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { useYeuThichStore } from '../../kho-luu-tru/yeuThichStore';
import { useTuiSachStore } from '../../kho-luu-tru/tuiSachStore';
import TheSach from '../../thanh-phan/TheSach.vue';

const yeuThich = useYeuThichStore();
const tuiSach = useTuiSachStore();
</script>
