<template>
    <div class="container py-4">
        <div class="d-flex align-items-center gap-2 mb-3">
            <router-link to="/kho-sach" class="btn btn-outline-secondary btn-sm">
                <i class="bi bi-arrow-left me-1"></i> Kho sách
            </router-link>
            <span class="text-phu small" v-if="sach">/ {{ sach.tenSach }}</span>
        </div>

        <div v-if="!sach" class="card p-4">
            <div class="row g-4">
                <div class="col-md-4"><div class="skeleton-shimmer" style="height: 380px;"></div></div>
                <div class="col-md-8">
                    <div class="skeleton-shimmer mb-3" style="height: 32px; width: 65%;"></div>
                    <div class="skeleton-shimmer mb-2" style="height: 20px; width: 40%;"></div>
                    <div class="skeleton-shimmer mb-4" style="height: 120px;"></div>
                </div>
            </div>
        </div>

        <template v-else>
            <div class="card p-4 mb-4">
                <div class="row g-4 align-items-start">
                    <div class="col-md-4">
                        <div class="position-relative rounded-4 overflow-hidden shadow">
                            <img :src="chuanHoaAnh(sach.hinhAnh)" :alt="sach.tenSach" class="img-fluid w-100" style="aspect-ratio: 3/4; object-fit: cover;" />
                            <span
                                class="position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2"
                                :class="sach.soQuyen > 0 ? 'bg-success' : 'bg-danger'"
                            >
                                {{ sach.soQuyen > 0 ? `Còn ${sach.soQuyen} quyển` : 'Tạm hết hàng' }}
                            </span>
                        </div>
                    </div>

                    <div class="col-md-5">
                        <span class="nhan-muc-chinh mb-2">{{ sach.maSach }}</span>
                        <h2 class="fw-bold text-chinh mb-2">{{ sach.tenSach }}</h2>
                        <p class="text-phu mb-3">
                            Tác giả: <strong class="text-chinh">{{ sach.nguonGoc_TacGia }}</strong>
                        </p>

                        <div class="fs-4 fw-bold text-nhan mb-3">{{ dinhDangTien(sach.donGia) }}</div>

                        <div class="bg-light rounded-4 p-3 mb-3 small d-grid gap-2">
                            <div class="d-flex justify-content-between">
                                <span class="text-phu">Nhà xuất bản:</span>
                                <strong class="text-end">{{ sach.maNXB?.tenNXB }}</strong>
                            </div>
                            <div class="d-flex justify-content-between">
                                <span class="text-phu">Năm xuất bản:</span>
                                <strong>{{ sach.namXuatBan }}</strong>
                            </div>
                            <div class="d-flex justify-content-between">
                                <span class="text-phu">Số lượng khả dụng:</span>
                                <strong :class="sach.soQuyen > 0 ? 'text-success' : 'text-danger'">{{ sach.soQuyen }} quyển</strong>
                            </div>
                        </div>

                        <h6 class="fw-bold text-chinh">Giới thiệu nội dung</h6>
                        <p class="text-phu small lh-lg mb-4">
                            {{ sach.moTa || 'Chưa có mô tả chi tiết cho cuốn sách này.' }}
                        </p>

                        <div class="d-flex gap-2">
                            <button
                                class="btn btn-nhan btn-lg flex-grow-1"
                                :disabled="sach.soQuyen <= 0"
                                @click="tuiSach.themVaoTui(sach)"
                            >
                                <i class="bi bi-bag-plus-fill me-2"></i> Thêm vào túi mượn
                            </button>
                            <button
                                class="btn btn-lg"
                                :class="yeuThich.laYeuThich(sach._id) ? 'btn-danger' : 'btn-outline-danger'"
                                @click="yeuThich.chuyenTrangThai(sach)"
                                title="Yêu thích"
                            >
                                <i class="bi" :class="yeuThich.laYeuThich(sach._id) ? 'bi-heart-fill' : 'bi-heart'"></i>
                            </button>
                        </div>
                    </div>

                    <div class="col-md-3">
                        <div class="card bg-light border-0 p-3">
                            <h6 class="fw-bold text-chinh mb-3">
                                <i class="bi bi-shield-check text-nhan me-1"></i> Quy định mượn sách
                            </h6>
                            <ul class="list-unstyled small text-phu d-grid gap-2 mb-3">
                                <li><i class="bi bi-check-circle-fill text-success me-2"></i>Hạng Thường: tối đa 5 cuốn / 14 ngày.</li>
                                <li><i class="bi bi-star-fill text-warning me-2"></i>Hạng VIP: tối đa 10 cuốn / 30 ngày.</li>
                                <li><i class="bi bi-arrow-repeat text-primary me-2"></i>Gia hạn online +7 ngày khi chưa quá hạn.</li>
                                <li><i class="bi bi-award text-nhan me-2"></i>Trả đúng hạn +10 điểm uy tín.</li>
                            </ul>
                            <router-link to="/noi-quy" class="btn btn-outline-secondary btn-sm w-100">
                                Xem đầy đủ nội quy
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="sachCungNXB.length > 0" class="mt-4">
                <h5 class="fw-bold text-chinh mb-3">Sách cùng Nhà xuất bản</h5>
                <div class="row g-4">
                    <div v-for="item in sachCungNXB" :key="item._id" class="col-6 col-md-3">
                        <TheSach :sach="item" @themTui="tuiSach.themVaoTui" />
                    </div>
                </div>
            </div>
        </template>
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import sachService from '../../dich-vu/sachService';
import { useTuiSachStore } from '../../kho-luu-tru/tuiSachStore';
import { useYeuThichStore } from '../../kho-luu-tru/yeuThichStore';
import { chuanHoaAnh } from '../../tien-ich/xuLyAnh';
import TheSach from '../../thanh-phan/TheSach.vue';

const route = useRoute();
const tuiSach = useTuiSachStore();
const yeuThich = useYeuThichStore();
const sach = ref(null);
const sachCungNXB = ref([]);

const dinhDangTien = (so) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(so || 0);

const taiChiTiet = async (id) => {
    sach.value = null;
    const res = await sachService.layChiTiet(id);
    sach.value = res.duLieu;

    if (sach.value?.maNXB?._id) {
        const resLienQuan = await sachService.layDanhSach({ maNXB: sach.value.maNXB._id, gioiHan: 5 });
        sachCungNXB.value = resLienQuan.duLieu.filter((s) => s._id !== sach.value._id).slice(0, 4);
    }
};

watch(() => route.params.id, (idMoi) => {
    if (idMoi) taiChiTiet(idMoi);
});

onMounted(() => taiChiTiet(route.params.id));
</script>
