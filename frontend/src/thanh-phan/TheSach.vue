<template>
    <div class="card the-sach-hover h-100 d-flex flex-column">
        <div class="khung-anh-bia position-relative">
            <router-link :to="`/sach/${sach._id}`" class="d-block w-100 h-100 text-decoration-none">
                <img :src="chuanHoaAnh(sach.hinhAnh)" :alt="sach.tenSach" />
            </router-link>

            <span
                class="position-absolute top-0 end-0 m-2 badge rounded-pill px-2 py-1 shadow-sm"
                :class="sach.soQuyen <= 5 ? 'bg-danger' : 'bg-success'"
            >
                <i class="bi me-1" :class="sach.soQuyen > 0 ? 'bi-check-circle-fill' : 'bi-x-circle-fill'"></i>
                {{ sach.soQuyen > 0 ? `Còn ${sach.soQuyen}` : 'Tạm hết' }}
            </span>

            <button
                type="button"
                class="btn btn-light btn-sm position-absolute top-0 start-0 m-2 rounded-circle shadow-sm d-flex align-items-center justify-content-center p-0"
                style="width: 32px; height: 32px;"
                :title="yeuThich.laYeuThich(sach._id) ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'"
                @click.stop="yeuThich.chuyenTrangThai(sach)"
            >
                <i
                    class="bi"
                    :class="yeuThich.laYeuThich(sach._id) ? 'bi-heart-fill text-danger' : 'bi-heart text-phu'"
                ></i>
            </button>

            <span class="position-absolute bottom-0 start-0 m-2 badge bg-dark bg-opacity-75 rounded-pill">
                {{ sach.namXuatBan }}
            </span>
        </div>

        <div class="card-body p-3 d-flex flex-column flex-grow-1">
            <div class="small text-phu text-truncate mb-1">
                <i class="bi bi-building me-1"></i>{{ sach.maNXB?.tenNXB || 'Nhà xuất bản' }}
            </div>

            <router-link :to="`/sach/${sach._id}`" class="text-decoration-none">
                <h6 class="fw-bold text-chinh mb-1 cat-2-dong" :title="sach.tenSach">{{ sach.tenSach }}</h6>
            </router-link>

            <div class="small text-phu mb-2 text-truncate">
                <i class="bi bi-pen me-1"></i>{{ sach.nguonGoc_TacGia }}
            </div>

            <div class="d-flex align-items-center justify-content-between mt-auto pt-2 border-top border-light">
                <span class="fw-bold text-nhan fs-6">{{ dinhDangTien(sach.donGia) }}</span>
                <span class="small text-phu">{{ sach.maSach }}</span>
            </div>

            <div class="d-flex gap-2 mt-2">
                <router-link :to="`/sach/${sach._id}`" class="btn btn-outline-secondary btn-sm flex-grow-1">
                    Chi tiết
                </router-link>
                <button
                    class="btn btn-nhan btn-sm flex-grow-1"
                    :disabled="sach.soQuyen <= 0"
                    @click="$emit('themTui', sach)"
                >
                    <i class="bi bi-bag-plus me-1"></i> Mượn
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useYeuThichStore } from '../kho-luu-tru/yeuThichStore';
import { chuanHoaAnh } from '../tien-ich/xuLyAnh';

defineProps({
    sach: { type: Object, required: true }
});
defineEmits(['themTui']);

const yeuThich = useYeuThichStore();

const dinhDangTien = (so) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(so || 0);
};
</script>
