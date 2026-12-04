<template>
    <div>
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3 class="fw-bold text-chinh mb-0">Quản Lý Sách</h3>
            <button class="btn btn-chinh" data-bs-toggle="modal" data-bs-target="#modalSach" @click="moFormThem">
                <i class="bi bi-plus-lg me-1"></i> Thêm sách mới
            </button>
        </div>

        <div class="card p-3">
            <div class="row g-2 mb-3">
                <div class="col-md-6">
                    <input v-model="tuKhoa" class="form-control form-control-sm" placeholder="Tìm theo mã sách, tên sách, tác giả..." />
                </div>
                <div class="col-md-4">
                    <select v-model="nxbLoc" class="form-select form-select-sm">
                        <option value="">-- Tất cả Nhà xuất bản --</option>
                        <option v-for="nxb in danhSachNXB" :key="nxb._id" :value="nxb._id">{{ nxb.tenNXB }}</option>
                    </select>
                </div>
                <div class="col-md-2 d-flex align-items-center">
                    <div class="form-check mb-0">
                        <input id="adminLocSapHet" v-model="chiSapHetHang" type="checkbox" class="form-check-input" />
                        <label for="adminLocSapHet" class="form-check-label small fw-semibold text-danger text-nowrap">
                            Sắp hết (≤ 5)
                        </label>
                    </div>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table align-middle small">
                    <thead>
                        <tr>
                            <th>Mã</th>
                            <th>Ảnh</th>
                            <th>Tên sách</th>
                            <th>Tác giả</th>
                            <th>NXB</th>
                            <th>Đơn giá</th>
                            <th>Số quyển</th>
                            <th class="text-end">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="s in danhSachPhanTrang" :key="s._id">
                            <td class="fw-semibold">{{ s.maSach }}</td>
                            <td>
                                <img :src="chuanHoaAnh(s.hinhAnh)" :alt="s.tenSach" class="rounded" style="width: 38px; height: 50px; object-fit: cover;" />
                            </td>
                            <td class="fw-bold text-chinh">{{ s.tenSach }}</td>
                            <td>{{ s.nguonGoc_TacGia }}</td>
                            <td>{{ s.maNXB?.tenNXB }}</td>
                            <td>{{ s.donGia?.toLocaleString('vi-VN') }}đ</td>
                            <td>
                                <span class="badge" :class="s.soQuyen <= 5 ? 'bg-danger' : 'bg-light text-dark border'">
                                    {{ s.soQuyen }}
                                </span>
                            </td>
                            <td class="text-end text-nowrap">
                                <button class="btn btn-outline-primary btn-sm me-1" data-bs-toggle="modal" data-bs-target="#modalSach" @click="moFormSua(s)" title="Sửa">
                                    <i class="fa-solid fa-pen-to-square me-1"></i> Sửa
                                </button>
                                <button class="btn btn-outline-danger btn-sm" @click="xoa(s._id)" title="Xóa">
                                    <i class="fa-solid fa-trash me-1"></i> Xóa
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

        <div class="modal fade" id="modalSach" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header border-0 px-4 pt-4">
                        <h5 class="modal-title fw-bold text-chinh">{{ dangSua ? 'Cập nhật Sách' : 'Thêm Sách mới' }}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" id="dongModalSach"></button>
                    </div>
                    <form @submit.prevent="luu">
                        <div class="modal-body px-4 row g-3">
                            <div class="col-md-4 text-center">
                                <img
                                    :src="form.hinhAnh || 'https://placehold.co/300x400/0F4C5C/FFFFFF?text=Bia+Sach'"
                                    class="rounded-3 shadow-sm mb-2 w-100"
                                    style="aspect-ratio: 3/4; object-fit: cover;"
                                />
                                <label class="btn btn-outline-secondary btn-sm w-100">
                                    <i class="fa-solid fa-upload me-1"></i> Tải ảnh bìa
                                    <input type="file" accept="image/*" class="d-none" @change="chonAnhSach" />
                                </label>
                            </div>
                            <div class="col-md-8 row g-2">
                                <div class="col-4">
                                    <label class="form-label small fw-semibold">Mã sách *</label>
                                    <input v-model="form.maSach" class="form-control" required />
                                </div>
                                <div class="col-8">
                                    <label class="form-label small fw-semibold">Tên sách *</label>
                                    <input v-model="form.tenSach" class="form-control" required />
                                </div>
                                <div class="col-6">
                                    <label class="form-label small fw-semibold">Tác giả *</label>
                                    <input v-model="form.nguonGoc_TacGia" class="form-control" required />
                                </div>
                                <div class="col-6">
                                    <label class="form-label small fw-semibold">Nhà xuất bản *</label>
                                    <select v-model="form.maNXB" class="form-select" required>
                                        <option value="">-- Chọn NXB --</option>
                                        <option v-for="nxb in danhSachNXB" :key="nxb._id" :value="nxb._id">{{ nxb.tenNXB }}</option>
                                    </select>
                                </div>
                                <div class="col-4">
                                    <label class="form-label small fw-semibold">Đơn giá *</label>
                                    <input v-model.number="form.donGia" type="number" class="form-control" required />
                                </div>
                                <div class="col-4">
                                    <label class="form-label small fw-semibold">Số quyển *</label>
                                    <input v-model.number="form.soQuyen" type="number" class="form-control" required />
                                </div>
                                <div class="col-4">
                                    <label class="form-label small fw-semibold">Năm XB *</label>
                                    <input v-model.number="form.namXuatBan" type="number" class="form-control" required />
                                </div>
                                <div class="col-12">
                                    <label class="form-label small fw-semibold">Mô tả</label>
                                    <textarea v-model="form.moTa" class="form-control" rows="2"></textarea>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer border-0 px-4 pb-4">
                            <button type="submit" class="btn btn-chinh">Lưu thông tin</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import sachService from '../../dich-vu/sachService';
import nhaXuatBanService from '../../dich-vu/nhaXuatBanService';
import PhanTrangBang from '../../thanh-phan/PhanTrangBang.vue';
import { thongBaoThanhCong, thongBaoLoi, xacNhanHanhDong } from '../../tien-ich/thongBao';
import { docAnhUpload, chuanHoaAnh } from '../../tien-ich/xuLyAnh';

const chonAnhSach = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
        form.hinhAnh = await docAnhUpload(file, 450, 600);
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const danhSach = ref([]);
const tuKhoa = ref('');
const nxbLoc = ref('');
const chiSapHetHang = ref(false);
const trangHienTai = ref(1);
const gioiHan = ref(10);
const danhSachLoc = computed(() => {
    const kw = tuKhoa.value.trim().toLowerCase();
    return danhSach.value.filter((s) => {
        const khopNXB = !nxbLoc.value || (s.maNXB?._id || s.maNXB) === nxbLoc.value;
        const khopKW = !kw || [s.maSach, s.tenSach, s.nguonGoc_TacGia].some((v) => v?.toLowerCase().includes(kw));
        const khopSapHet = !chiSapHetHang.value || s.soQuyen <= 5;
        return khopNXB && khopKW && khopSapHet;
    });
});
const danhSachPhanTrang = computed(() => {
    const batDau = (trangHienTai.value - 1) * gioiHan.value;
    return danhSachLoc.value.slice(batDau, batDau + gioiHan.value);
});
const danhSachNXB = ref([]);
const dangSua = ref(null);
const form = reactive({ maSach: '', tenSach: '', nguonGoc_TacGia: '', maNXB: '', donGia: 0, soQuyen: 1, namXuatBan: 2024, hinhAnh: '', moTa: '' });

const taiDuLieu = async () => {
    const [resSach, resNXB] = await Promise.all([sachService.layDanhSach({ gioiHan: 100 }), nhaXuatBanService.layDanhSach()]);
    danhSach.value = resSach.duLieu;
    danhSachNXB.value = resNXB.duLieu;
};

const moFormThem = () => {
    dangSua.value = null;
    Object.assign(form, { maSach: '', tenSach: '', nguonGoc_TacGia: '', maNXB: '', donGia: 0, soQuyen: 1, namXuatBan: 2024, hinhAnh: '', moTa: '' });
};

const moFormSua = (s) => {
    dangSua.value = s._id;
    Object.assign(form, { ...s, maNXB: s.maNXB?._id || s.maNXB });
};

const luu = async () => {
    try {
        if (dangSua.value) await sachService.capNhat(dangSua.value, form);
        else await sachService.taoMoi(form);
        thongBaoThanhCong('Lưu sách thành công!');
        document.getElementById('dongModalSach')?.click();
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const xoa = async (id) => {
    if (!(await xacNhanHanhDong('Xóa sách này?'))) return;
    try {
        await sachService.xoa(id);
        thongBaoThanhCong('Đã xóa sách.');
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

onMounted(taiDuLieu);
</script>
