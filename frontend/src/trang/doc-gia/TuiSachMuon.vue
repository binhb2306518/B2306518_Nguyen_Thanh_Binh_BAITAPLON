<template>
    <div class="container py-4">
        <h3 class="fw-bold text-chinh mb-4">
            <i class="bi bi-bag-check-fill me-2 text-nhan"></i> Túi Sách Mượn ({{ tuiSach.soLuong }})
        </h3>

        <div v-if="tuiSach.soLuong === 0" class="card p-5 text-center text-phu">
            <i class="bi bi-bag-x fs-1 opacity-50"></i>
            <p class="mt-2">Túi sách của bạn đang trống.</p>
            <div>
                <router-link to="/" class="btn btn-chinh">Khám phá kho sách ngay</router-link>
            </div>
        </div>

        <div v-else class="row g-4">
            <div class="col-lg-8">
                <div class="card p-3" v-auto-animate>
                    <div
                        v-for="sach in tuiSach.danhSach"
                        :key="sach._id"
                        class="d-flex align-items-center gap-3 py-3 border-bottom"
                    >
                        <img :src="chuanHoaAnh(sach.hinhAnh)" class="rounded-3 shadow-sm" style="width: 64px; height: 86px; object-fit: cover;" />
                        <div class="flex-grow-1">
                            <h6 class="fw-bold text-chinh mb-1">{{ sach.tenSach }}</h6>
                            <div class="small text-phu">{{ sach.maSach }} • {{ sach.nguonGoc_TacGia }}</div>
                        </div>
                        <button class="btn btn-outline-danger btn-sm" @click="tuiSach.xoaKhoiTui(sach._id)" title="Xóa khỏi túi">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div class="col-lg-4">
                <div class="card p-4">
                    <h5 class="fw-bold text-chinh mb-3">Thông tin đặt mượn</h5>
                    <div class="mb-3">
                        <label class="form-label small fw-semibold">Ngày dự kiến đến nhận sách</label>
                        <input
                            v-model="ngayMuon"
                            type="date"
                            class="form-control"
                            :min="ngayToiThieu"
                            :max="ngayToiDa"
                        />
                        <div class="form-text text-phu">
                            Hạng {{ hangDocGia }} được đặt trước tối đa {{ soNgayDatTruoc }} ngày.
                        </div>
                    </div>

                    <div class="alert alert-info border-0 rounded-4 small">
                        <div><strong>Thời hạn mượn:</strong> {{ soNgayMuon }} ngày</div>
                        <div><strong>Hạn trả dự kiến:</strong> {{ hanTraDuKien }}</div>
                    </div>

                    <button class="btn btn-nhan w-100 py-2" :disabled="dangGui" @click="guiYeuCau">
                        <i class="bi bi-send-check me-1"></i>
                        {{ dangGui ? 'Đang gửi...' : 'Gửi yêu cầu mượn sách' }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useTuiSachStore } from '../../kho-luu-tru/tuiSachStore';
import { useXacThucStore } from '../../kho-luu-tru/xacThucStore';
import muonSachService from '../../dich-vu/muonSachService';
import { thongBaoThanhCong, thongBaoLoi } from '../../tien-ich/thongBao';
import { chuanHoaAnh } from '../../tien-ich/xuLyAnh';

const router = useRouter();
const tuiSach = useTuiSachStore();
const xacThuc = useXacThucStore();

const dangGui = ref(false);
const hangDocGia = computed(() => xacThuc.nguoiDung?.loaiDocGia || 'Thuong');
const soNgayDatTruoc = computed(() => (hangDocGia.value === 'VIP' ? 7 : 3));
const soNgayMuon = computed(() => (hangDocGia.value === 'VIP' ? 30 : 14));

const formatInputDate = (d) => d.toISOString().split('T')[0];
const homNay = new Date();
const ngayToiThieu = formatInputDate(homNay);
const ngayToiDa = computed(() => {
    const d = new Date();
    d.setDate(d.getDate() + soNgayDatTruoc.value);
    return formatInputDate(d);
});

const ngayMuon = ref(ngayToiThieu);

const hanTraDuKien = computed(() => {
    const d = new Date(ngayMuon.value);
    d.setDate(d.getDate() + soNgayMuon.value);
    return d.toLocaleDateString('vi-VN');
});

const guiYeuCau = async () => {
    if (!xacThuc.laDocGia) {
        thongBaoLoi('Vui lòng đăng nhập tài khoản Độc giả trước khi gửi yêu cầu.');
        return;
    }
    dangGui.value = true;
    try {
        const danhSachSach = tuiSach.danhSach.map((s) => ({
            maSach: s._id,
            ngayMuon: ngayMuon.value
        }));
        const res = await muonSachService.dangKyHangLoat(danhSachSach);
        thongBaoThanhCong(res.thongBao);
        tuiSach.xoaTatCa();
        router.push('/lich-su');
    } catch (err) {
        thongBaoLoi(err.message);
    } finally {
        dangGui.value = false;
    }
};
</script>
