<template>
    <div class="container py-4">
        <div class="text-center mb-4">
            <span class="nhan-muc-chinh mb-2"><i class="bi bi-headset"></i> HỖ TRỢ ĐỘC GIẢ</span>
            <h2 class="fw-bold text-chinh">Liên Hệ Thư Viện Số CT449</h2>
            <p class="text-phu small">Giải đáp thắc mắc về thẻ thư viện, gia hạn sách và góp ý dịch vụ</p>
        </div>

        <div class="row g-4">
            <div class="col-lg-5">
                <div class="card bg-chinh text-white p-4 h-100 border-0">
                    <h5 class="fw-bold mb-4">Thông tin liên hệ trực tiếp</h5>
                    <div class="d-grid gap-3 small">
                        <div class="d-flex gap-3 align-items-start">
                            <span class="bg-white bg-opacity-10 rounded-3 p-2 text-warning"><i class="bi bi-geo-alt-fill fs-5"></i></span>
                            <div>
                                <div class="fw-bold">Địa chỉ Thư viện</div>
                                <div class="text-white-50">Khu II, Đường 3/2, P. Xuân Khánh, Q. Ninh Kiều, TP. Cần Thơ</div>
                            </div>
                        </div>
                        <div class="d-flex gap-3 align-items-start">
                            <span class="bg-white bg-opacity-10 rounded-3 p-2 text-warning"><i class="bi bi-telephone-fill fs-5"></i></span>
                            <div>
                                <div class="fw-bold">Hotline Thủ thư</div>
                                <div class="text-white-50">0354496983</div>
                            </div>
                        </div>
                        <div class="d-flex gap-3 align-items-start">
                            <span class="bg-white bg-opacity-10 rounded-3 p-2 text-warning"><i class="bi bi-envelope-fill fs-5"></i></span>
                            <div>
                                <div class="fw-bold">Email hỗ trợ</div>
                                <div class="text-white-50">binhb2306518@student.ctu.edu.vn</div>
                            </div>
                        </div>
                        <div class="d-flex gap-3 align-items-start">
                            <span class="bg-white bg-opacity-10 rounded-3 p-2 text-warning"><i class="bi bi-clock-fill fs-5"></i></span>
                            <div>
                                <div class="fw-bold">Giờ phục vụ tại quầy</div>
                                <div class="text-white-50">Thứ 2 – Chủ nhật: 07:30 – 21:00</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-lg-7">
                <div class="card p-4 h-100">
                    <h5 class="fw-bold text-chinh mb-3">Gửi tin nhắn / Yêu cầu hỗ trợ</h5>
                    <form @submit.prevent="guiLienHe" class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label small fw-semibold">Họ và tên *</label>
                            <input v-model="form.hoTen" class="form-control" placeholder="Nguyễn Thanh Bình" required />
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small fw-semibold">Số điện thoại / Email *</label>
                            <input v-model="form.lienHe" class="form-control" placeholder="09xxxxxxxx" required />
                        </div>
                        <div class="col-12">
                            <label class="form-label small fw-semibold">Chủ đề</label>
                            <select v-model="form.chuDe" class="form-select">
                                <option>Hỗ trợ gia hạn / trả sách</option>
                                <option>Mở khóa thẻ độc giả</option>
                                <option>Đề xuất bổ sung đầu sách mới</option>
                                <option>Khác</option>
                            </select>
                        </div>
                        <div class="col-12">
                            <label class="form-label small fw-semibold">Nội dung *</label>
                            <textarea v-model="form.noiDung" class="form-control" rows="4" placeholder="Nhập nội dung cần hỗ trợ..." required></textarea>
                        </div>
                        <div class="col-12">
                            <button type="submit" class="btn btn-nhan px-4">
                                <i class="bi bi-send-fill me-1"></i> Gửi yêu cầu
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import { thongBaoThanhCong } from '../../tien-ich/thongBao';

const form = reactive({
    hoTen: '',
    lienHe: '',
    chuDe: 'Hỗ trợ gia hạn / trả sách',
    noiDung: ''
});

const guiLienHe = () => {
    thongBaoThanhCong('Đã gửi yêu cầu hỗ trợ tới Thủ thư!');
    form.hoTen = '';
    form.lienHe = '';
    form.noiDung = '';
};
</script>
