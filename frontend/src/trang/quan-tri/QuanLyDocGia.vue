<template>
    <div>
        <h3 class="fw-bold text-chinh mb-4">Quản Lý Độc Giả</h3>

        <div class="card p-3">
            <div class="row g-2 mb-3">
                <div class="col-md-5">
                    <input v-model="tuKhoa" class="form-control form-control-sm" placeholder="Tìm theo mã độc giả, họ tên, SĐT..." />
                </div>
                <div class="col-md-3">
                    <select v-model="hangLoc" class="form-select form-select-sm">
                        <option value="">-- Tất cả hạng thẻ --</option>
                        <option value="Thuong">Thường</option>
                        <option value="VIP">VIP</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <select v-model="trangThaiLoc" class="form-select form-select-sm">
                        <option value="">-- Tất cả trạng thái --</option>
                        <option value="HoatDong">Hoạt động</option>
                        <option value="BiKhoa">Bị khóa</option>
                    </select>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table align-middle small">
                    <thead>
                        <tr>
                            <th>Mã</th>
                            <th>Họ tên</th>
                            <th>Điện thoại</th>
                            <th>Hạng thẻ</th>
                            <th>Điểm uy tín</th>
                            <th>Trạng thái</th>
                            <th class="text-end">Thao tác nhanh</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="dg in danhSachPhanTrang" :key="dg._id">
                            <td class="fw-semibold">{{ dg.maDocGia }}</td>
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <img
                                        v-if="dg.avatar"
                                        :src="dg.avatar"
                                        class="rounded-circle object-fit-cover"
                                        style="width: 30px; height: 30px;"
                                    />
                                    <span class="fw-bold text-chinh">{{ dg.hoLot }} {{ dg.ten }}</span>
                                </div>
                            </td>
                            <td>{{ dg.dienThoai }}</td>
                            <td>
                                <span class="badge rounded-pill" :class="dg.loaiDocGia === 'VIP' ? 'badge-vip' : 'bg-secondary'">
                                    {{ dg.loaiDocGia }}
                                </span>
                            </td>
                            <td class="fw-semibold">{{ dg.diemUyTin }}</td>
                            <td>
                                <span class="badge rounded-pill" :class="dg.trangThaiTaiKhoan === 'HoatDong' ? 'bg-success' : 'bg-danger'">
                                    {{ dg.trangThaiTaiKhoan }}
                                </span>
                            </td>
                            <td class="text-end text-nowrap">
                                <button class="btn btn-outline-warning btn-sm me-1" @click="doiHang(dg)">
                                    {{ dg.loaiDocGia === 'VIP' ? 'Hạ Thường' : 'Nâng VIP' }}
                                </button>
                                <button
                                    class="btn btn-sm"
                                    :class="dg.trangThaiTaiKhoan === 'HoatDong' ? 'btn-outline-danger' : 'btn-outline-success'"
                                    @click="doiTrangThai(dg)"
                                >
                                    {{ dg.trangThaiTaiKhoan === 'HoatDong' ? 'Khóa thẻ' : 'Mở khóa' }}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <PhanTrangBang
                :tongSo="danhSachLoc.length"
                v-model:trangHienTai="trangHienTai"
                v-model:gioiHan="gioiHan"
            />
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import docGiaService from '../../dich-vu/docGiaService';
import PhanTrangBang from '../../thanh-phan/PhanTrangBang.vue';
import { thongBaoThanhCong, thongBaoLoi } from '../../tien-ich/thongBao';

const danhSach = ref([]);
const tuKhoa = ref('');
const hangLoc = ref('');
const trangThaiLoc = ref('');
const trangHienTai = ref(1);
const gioiHan = ref(10);
const danhSachLoc = computed(() => {
    const kw = tuKhoa.value.trim().toLowerCase();
    return danhSach.value.filter((dg) => {
        const khopHang = !hangLoc.value || dg.loaiDocGia === hangLoc.value;
        const khopTT = !trangThaiLoc.value || dg.trangThaiTaiKhoan === trangThaiLoc.value;
        const hoTen = `${dg.hoLot || ''} ${dg.ten || ''}`;
        const khopKW = !kw || [dg.maDocGia, hoTen, dg.dienThoai].some((v) => v?.toLowerCase().includes(kw));
        return khopHang && khopTT && khopKW;
    });
});
const danhSachPhanTrang = computed(() => {
    const batDau = (trangHienTai.value - 1) * gioiHan.value;
    return danhSachLoc.value.slice(batDau, batDau + gioiHan.value);
});

const taiDuLieu = async () => {
    const res = await docGiaService.layDanhSach();
    danhSach.value = res.duLieu;
};

const doiHang = async (dg) => {
    try {
        const hangMoi = dg.loaiDocGia === 'VIP' ? 'Thuong' : 'VIP';
        await docGiaService.thayDoiTrangThai(dg._id, { loaiDocGia: hangMoi });
        thongBaoThanhCong(`Đã chuyển hạng sang ${hangMoi}`);
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const doiTrangThai = async (dg) => {
    try {
        const ttMoi = dg.trangThaiTaiKhoan === 'HoatDong' ? 'BiKhoa' : 'HoatDong';
        await docGiaService.thayDoiTrangThai(dg._id, { trangThaiTaiKhoan: ttMoi });
        thongBaoThanhCong(`Đã cập nhật trạng thái: ${ttMoi}`);
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

onMounted(taiDuLieu);
</script>
