<template>
    <div class="modal fade" id="modalTraSach" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 shadow" v-if="phieu">
                <div class="modal-header border-0">
                    <h5 class="modal-title fw-bold text-chinh">Xác nhận trả sách</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" id="nutDongModalTraSach"></button>
                </div>
                <div class="modal-body">
                    <div class="p-3 bg-light rounded-3 mb-3 small">
                        <div><strong>Độc giả:</strong> {{ phieu.maDocGia?.hoLot }} {{ phieu.maDocGia?.ten }} ({{ phieu.maDocGia?.loaiDocGia }})</div>
                        <div><strong>Sách:</strong> {{ phieu.maSach?.tenSach }}</div>
                        <div><strong>Hạn trả:</strong> {{ dinhDangNgay(phieu.hanTra) }}</div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label fw-semibold">Tình trạng sách khi trả</label>
                        <select v-model="tinhTrangTra" class="form-select">
                            <option value="NguyenVen">Nguyên vẹn (0đ)</option>
                            <option value="HuHongNhe">Hư hỏng nhẹ (30% đơn giá)</option>
                            <option value="HuHongNang_Mat">Hư hỏng nặng / Mất sách (300% đơn giá)</option>
                        </select>
                    </div>

                    <div class="alert alert-warning small mb-0">
                        <div><strong>Phí trễ hạn dự kiến:</strong> {{ dinhDangTien(tienPhatTre) }} ({{ soNgayTinhPhat }} ngày tính phạt)</div>
                        <div><strong>Phí bồi thường:</strong> {{ dinhDangTien(tienPhatHuHong) }}</div>
                        <hr class="my-1" />
                        <div class="fs-6 fw-bold text-danger">Tổng tiền thu: {{ dinhDangTien(tienPhatTre + tienPhatHuHong) }}</div>
                    </div>
                </div>
                <div class="modal-footer border-0">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                    <button type="button" class="btn btn-chinh" @click="xacNhan">Xác nhận trả sách</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
    phieu: { type: Object, default: null }
});
const emit = defineEmits(['xacNhanTra']);

const tinhTrangTra = ref('NguyenVen');

const soNgayTinhPhat = computed(() => {
    if (!props.phieu) return 0;
    const han = new Date(props.phieu.hanTra);
    han.setHours(0, 0, 0, 0);
    const homNay = new Date();
    homNay.setHours(0, 0, 0, 0);
    const tre = Math.max(0, Math.ceil((homNay - han) / (24 * 60 * 60 * 1000)));
    const mien = props.phieu.maDocGia?.loaiDocGia === 'VIP' ? 2 : 0;
    return Math.max(0, tre - mien);
});

const tienPhatTre = computed(() => {
    const donGiaNgay = props.phieu?.maDocGia?.loaiDocGia === 'VIP' ? 1000 : 2000;
    return soNgayTinhPhat.value * donGiaNgay;
});

const tienPhatHuHong = computed(() => {
    const gia = props.phieu?.maSach?.donGia || 0;
    if (tinhTrangTra.value === 'HuHongNhe') return Math.round(gia * 0.3);
    if (tinhTrangTra.value === 'HuHongNang_Mat') return Math.round(gia * 3);
    return 0;
});

const xacNhan = () => {
    emit('xacNhanTra', { id: props.phieu._id, tinhTrangTra: tinhTrangTra.value });
    tinhTrangTra.value = 'NguyenVen';
    document.getElementById('nutDongModalTraSach')?.click();
};

const dinhDangNgay = (d) => new Date(d).toLocaleDateString('vi-VN');
const dinhDangTien = (so) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(so || 0);
</script>
