<template>
    <div class="container py-4" v-if="xacThuc.nguoiDung">
        <div class="row g-4">
            <!-- Cot trai: The Doc gia dien tu voi Avatar + Hang VIP/Thuong + Diem uy tin -->
            <div class="col-lg-4">
                <div
                    class="card border-0 p-4 text-white shadow mb-3"
                    style="background: linear-gradient(145deg, #0F4C5C 0%, #0A3642 100%);"
                >
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <span class="small text-white-50 fw-semibold">THẺ ĐỘC GIẢ ĐIỆN TỬ</span>
                        <span
                            class="badge rounded-pill px-3 py-1"
                            :class="xacThuc.nguoiDung.loaiDocGia === 'VIP' ? 'badge-vip' : 'bg-light text-dark'"
                        >
                            <i class="bi me-1" :class="xacThuc.nguoiDung.loaiDocGia === 'VIP' ? 'bi-crown-fill' : 'bi-person-fill'"></i>
                            Hạng {{ xacThuc.nguoiDung.loaiDocGia }}
                        </span>
                    </div>

                    <div class="d-flex align-items-center gap-3 mb-4">
                        <label class="position-relative flex-shrink-0" style="cursor: pointer;" title="Bấm để đổi ảnh đại diện">
                            <img
                                v-if="form.avatar || xacThuc.nguoiDung.avatar"
                                :src="form.avatar || xacThuc.nguoiDung.avatar"
                                alt="Avatar"
                                class="rounded-circle object-fit-cover shadow border border-3 border-white"
                                style="width: 72px; height: 72px;"
                            />
                            <div
                                v-else
                                class="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow"
                                :class="xacThuc.nguoiDung.loaiDocGia === 'VIP' ? 'bg-warning border border-3 border-white' : 'bg-info border border-3 border-white'"
                                style="width: 72px; height: 72px; font-size: 1.75rem;"
                            >
                                {{ chuCaiDau }}
                            </div>
                            <span
                                class="position-absolute bottom-0 end-0 bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                                style="width: 24px; height: 24px; font-size: 0.7rem;"
                            >
                                <i class="fa-solid fa-camera"></i>
                            </span>
                            <input type="file" accept="image/*" class="d-none" @change="chonAvatar" />
                        </label>
                        <div>
                            <h4 class="fw-bold mb-1">{{ xacThuc.nguoiDung.hoLot }} {{ xacThuc.nguoiDung.ten }}</h4>
                            <div class="small text-white-50">Mã thẻ: <strong class="text-white">{{ xacThuc.nguoiDung.maDocGia }}</strong></div>
                            <span
                                class="badge rounded-pill mt-1"
                                :class="xacThuc.nguoiDung.trangThaiTaiKhoan === 'HoatDong' ? 'bg-success' : 'bg-danger'"
                            >
                                {{ xacThuc.nguoiDung.trangThaiTaiKhoan === 'HoatDong' ? 'Đang hoạt động' : 'Đang bị khóa' }}
                            </span>
                        </div>
                    </div>

                    <div class="bg-white bg-opacity-10 rounded-4 p-3">
                        <div class="d-flex justify-content-between align-items-center small mb-2">
                            <span>Điểm uy tín hiện tại</span>
                            <span class="fs-5 fw-bold text-warning">{{ xacThuc.nguoiDung.diemUyTin }} điểm</span>
                        </div>
                        <div class="progress mb-2" style="height: 8px;">
                            <div
                                class="progress-bar bg-warning"
                                :style="{ width: Math.min(100, xacThuc.nguoiDung.diemUyTin) + '%' }"
                            ></div>
                        </div>
                        <div class="small text-white-50">
                            <span v-if="xacThuc.nguoiDung.loaiDocGia === 'Thuong'">
                                Còn thiếu {{ Math.max(0, 100 - xacThuc.nguoiDung.diemUyTin) }} điểm để lên hạng VIP.
                            </span>
                            <span v-else>
                                Bạn đang hưởng đầy đủ đặc quyền VIP (tối đa 10 cuốn / 30 ngày).
                            </span>
                        </div>
                    </div>
                </div>

                <div class="card p-3 d-grid gap-2">
                    <router-link to="/lich-su" class="btn btn-outline-secondary text-start">
                        <i class="bi bi-clock-history me-2 text-chinh"></i> Lịch sử mượn trả sách
                    </router-link>
                    <router-link to="/sach-yeu-thich" class="btn btn-outline-secondary text-start">
                        <i class="bi bi-heart-fill me-2 text-danger"></i> Danh sách sách yêu thích
                    </router-link>
                    <button class="btn btn-outline-danger text-start" @click="dangXuat">
                        <i class="bi bi-box-arrow-right me-2"></i> Đăng xuất tài khoản
                    </button>
                </div>
            </div>

            <!-- Cot phai: Cap nhat thong tin & Doi mat khau -->
            <div class="col-lg-8">
                <div class="card p-4 mb-4">
                    <h5 class="fw-bold text-chinh mb-3">Thông tin cá nhân</h5>
                    <form @submit.prevent="luuHoSo">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label small fw-semibold">Họ lót</label>
                                <input v-model="form.hoLot" class="form-control" required />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label small fw-semibold">Tên</label>
                                <input v-model="form.ten" class="form-control" required />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label small fw-semibold">Số điện thoại</label>
                                <input v-model="form.dienThoai" class="form-control" required />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label small fw-semibold">Phái</label>
                                <select v-model="form.phai" class="form-select">
                                    <option value="Nam">Nam</option>
                                    <option value="Nu">Nữ</option>
                                    <option value="Khac">Khác</option>
                                </select>
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-semibold">Địa chỉ</label>
                                <input v-model="form.diaChi" class="form-control" />
                            </div>
                        </div>
                        <button type="submit" class="btn btn-chinh mt-3">Lưu thay đổi</button>
                    </form>
                </div>

                <div class="card p-4">
                    <h5 class="fw-bold text-chinh mb-3">Đổi mật khẩu</h5>
                    <form @submit.prevent="doiMatKhau" class="row g-3">
                        <div class="col-md-6">
                            <OInputMatKhau v-model="matKhau.matKhauCu" placeholder="Mật khẩu cũ" required />
                        </div>
                        <div class="col-md-6">
                            <OInputMatKhau v-model="matKhau.matKhauMoi" placeholder="Mật khẩu mới" required />
                        </div>
                        <div class="col-12">
                            <button type="submit" class="btn btn-outline-primary">Cập nhật mật khẩu</button>
                        </div>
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
import docGiaService from '../../dich-vu/docGiaService';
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
const chuCaiDau = computed(() => (xacThuc.nguoiDung?.ten || 'D').charAt(0).toUpperCase());

const dangXuat = () => {
    xacThuc.dangXuat();
    thongBaoThanhCong('Đã đăng xuất.');
    router.push('/');
};

const form = reactive({
    hoLot: xacThuc.nguoiDung?.hoLot || '',
    ten: xacThuc.nguoiDung?.ten || '',
    dienThoai: xacThuc.nguoiDung?.dienThoai || '',
    phai: xacThuc.nguoiDung?.phai || 'Nam',
    diaChi: xacThuc.nguoiDung?.diaChi || '',
    avatar: xacThuc.nguoiDung?.avatar || ''
});

const matKhau = reactive({ matKhauCu: '', matKhauMoi: '' });

const luuHoSo = async () => {
    try {
        await docGiaService.capNhatHoSo(form);
        await xacThuc.taiLaiThongTin();
        thongBaoThanhCong('Cập nhật hồ sơ thành công!');
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const doiMatKhau = async () => {
    try {
        await docGiaService.doiMatKhau(matKhau);
        matKhau.matKhauCu = '';
        matKhau.matKhauMoi = '';
        thongBaoThanhCong('Đổi mật khẩu thành công!');
    } catch (err) {
        thongBaoLoi(err.message);
    }
};
</script>
