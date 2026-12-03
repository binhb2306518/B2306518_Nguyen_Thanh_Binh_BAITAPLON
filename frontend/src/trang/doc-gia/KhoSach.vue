<template>
    <div class="container py-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <div>
                <h3 class="fw-bold text-chinh mb-1">
                    <i class="bi bi-bookshelf me-2 text-nhan"></i> Kho Sách Thư Viện
                </h3>
                <p class="small text-phu mb-0">Tìm kiếm và lọc nhanh toàn bộ đầu sách đang lưu hành</p>
            </div>
            <span class="nhan-muc-chinh">
                Tổng: {{ phanTrang.tongSo || 0 }} đầu sách
            </span>
        </div>

        <div class="row g-4">
            <!-- Sidebar Bo Loc -->
            <div class="col-lg-3">
                <div class="card p-3 sticky-top" style="top: 90px;">
                    <h6 class="fw-bold text-chinh mb-3">
                        <i class="bi bi-funnel me-1 text-nhan"></i> Bộ lọc tìm kiếm
                    </h6>

                    <div class="mb-3">
                        <label class="form-label small fw-semibold">Từ khóa</label>
                        <input
                            v-model="boLoc.tuKhoa"
                            type="text"
                            class="form-control"
                            placeholder="Tên sách, tác giả..."
                            @keyup.enter="taiSach(1)"
                        />
                    </div>

                    <div class="mb-3 position-relative" @mouseenter="moNXB = true" @mouseleave="moNXB = false">
                        <label class="form-label small fw-semibold">Nhà xuất bản (Đưa chuột để chọn)</label>
                        <button type="button" class="form-select text-start text-truncate">
                            {{ tenNXBDangChon }}
                        </button>
                        <div
                            v-show="moNXB"
                            class="list-group danh-muc-nxb border rounded-3 shadow position-absolute w-100 bg-white"
                            style="z-index: 20; max-height: 260px; overflow-y: auto;"
                        >
                            <button
                                type="button"
                                class="list-group-item list-group-item-action text-start"
                                :class="{ 'dang-chon': boLoc.maNXB === '' }"
                                @click="boLoc.maNXB = ''; moNXB = false; taiSach(1)"
                            >
                                Tất cả NXB
                            </button>
                            <button
                                v-for="nxb in danhSachNXB"
                                :key="nxb._id"
                                type="button"
                                class="list-group-item list-group-item-action text-start text-truncate"
                                :class="{ 'dang-chon': boLoc.maNXB === nxb._id }"
                                @click="boLoc.maNXB = nxb._id; moNXB = false; taiSach(1)"
                            >
                                {{ nxb.tenNXB }}
                            </button>
                        </div>
                    </div>

                    <div class="form-check mb-3">
                        <input id="locSapHet" v-model="chiSapHetHang" type="checkbox" class="form-check-input" />
                        <label for="locSapHet" class="form-check-label small fw-semibold text-danger">
                            Sắp hết hàng (≤ 5 quyển)
                        </label>
                    </div>

                    <div class="mb-3">
                        <label class="form-label small fw-semibold">Năm xuất bản</label>
                        <input
                            v-model="boLoc.namXuatBan"
                            type="number"
                            class="form-control"
                            placeholder="VD: 2023"
                            @change="taiSach(1)"
                        />
                    </div>

                    <div class="d-grid gap-2">
                        <button class="btn btn-chinh btn-sm" @click="taiSach(1)">Áp dụng lọc</button>
                        <button class="btn btn-outline-secondary btn-sm" @click="xoaBoLoc">Đặt lại</button>
                    </div>
                </div>
            </div>

            <!-- Danh sach sach -->
            <div class="col-lg-9">
                <div v-if="dangTai" class="row g-4">
                    <div v-for="n in 6" :key="n" class="col-6 col-md-4">
                        <div class="card p-3 h-100">
                            <div class="skeleton-shimmer mb-3" style="height: 220px;"></div>
                            <div class="skeleton-shimmer mb-2" style="height: 18px; width: 85%;"></div>
                            <div class="skeleton-shimmer" style="height: 32px;"></div>
                        </div>
                    </div>
                </div>

                <div v-else-if="danhSachHienThi.length > 0" class="row g-4" v-auto-animate>
                    <div v-for="sach in danhSachHienThi" :key="sach._id" class="col-6 col-md-4">
                        <TheSach :sach="sach" @themTui="tuiSach.themVaoTui" />
                    </div>
                </div>

                <div v-else class="card p-5 text-center text-phu">
                    <i class="bi bi-journal-x fs-1 opacity-50"></i>
                    <p class="mt-2 mb-0">Không tìm thấy cuốn sách nào phù hợp.</p>
                </div>

                <nav v-if="phanTrang.tongSoTrang > 1" class="mt-4 d-flex justify-content-center">
                    <ul class="pagination gap-1">
                        <li class="page-item" :class="{ disabled: phanTrang.trangHienTai === 1 }">
                            <button class="page-link rounded-3" @click="taiSach(phanTrang.trangHienTai - 1)">Trước</button>
                        </li>
                        <li
                            v-for="p in phanTrang.tongSoTrang"
                            :key="p"
                            class="page-item"
                            :class="{ active: p === phanTrang.trangHienTai }"
                        >
                            <button class="page-link rounded-3" @click="taiSach(p)">{{ p }}</button>
                        </li>
                        <li class="page-item" :class="{ disabled: phanTrang.trangHienTai === phanTrang.tongSoTrang }">
                            <button class="page-link rounded-3" @click="taiSach(phanTrang.trangHienTai + 1)">Sau</button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import sachService from '../../dich-vu/sachService';
import nhaXuatBanService from '../../dich-vu/nhaXuatBanService';
import { useTuiSachStore } from '../../kho-luu-tru/tuiSachStore';
import TheSach from '../../thanh-phan/TheSach.vue';

const route = useRoute();
const tuiSach = useTuiSachStore();

const dangTai = ref(false);
const moNXB = ref(false);
const chiSapHetHang = ref(false);
const danhSachSach = ref([]);
const danhSachNXB = ref([]);
const phanTrang = ref({ trangHienTai: 1, tongSoTrang: 1, tongSo: 0 });

const tenNXBDangChon = computed(() => {
    if (!boLoc.maNXB) return 'Tất cả NXB';
    return danhSachNXB.value.find((n) => n._id === boLoc.maNXB)?.tenNXB || 'Tất cả NXB';
});

const danhSachHienThi = computed(() => {
    if (!chiSapHetHang.value) return danhSachSach.value;
    return danhSachSach.value.filter((s) => s.soQuyen <= 5);
});
const boLoc = reactive({
    tuKhoa: route.query.tuKhoa || '',
    maNXB: route.query.maNXB || '',
    namXuatBan: ''
});

const taiSach = async (trang = 1) => {
    dangTai.value = true;
    try {
        const res = await sachService.layDanhSach({
            tuKhoa: boLoc.tuKhoa || undefined,
            maNXB: boLoc.maNXB || undefined,
            namXuatBan: boLoc.namXuatBan || undefined,
            trang,
            gioiHan: 9
        });
        danhSachSach.value = res.duLieu;
        phanTrang.value = res.phanTrang;
    } finally {
        dangTai.value = false;
    }
};

const xoaBoLoc = () => {
    boLoc.tuKhoa = '';
    boLoc.maNXB = '';
    boLoc.namXuatBan = '';
    taiSach(1);
};

watch(
    () => route.query.tuKhoa,
    (tuKhoaMoi) => {
        boLoc.tuKhoa = tuKhoaMoi || '';
        taiSach(1);
    }
);

onMounted(async () => {
    const [resNXB] = await Promise.all([nhaXuatBanService.layDanhSach(), taiSach(1)]);
    danhSachNXB.value = resNXB.duLieu;
});
</script>
