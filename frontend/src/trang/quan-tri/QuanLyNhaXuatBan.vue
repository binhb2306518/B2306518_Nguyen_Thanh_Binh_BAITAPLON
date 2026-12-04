<template>
    <div>
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3 class="fw-bold text-chinh mb-0">Quản Lý Nhà Xuất Bản</h3>
            <button class="btn btn-chinh" data-bs-toggle="modal" data-bs-target="#modalNXB" @click="moFormThem">
                <i class="bi bi-plus-lg me-1"></i> Thêm NXB
            </button>
        </div>

        <div class="card p-3">
            <div class="row g-2 mb-3">
                <div class="col-md-6">
                    <input v-model="tuKhoa" class="form-control form-control-sm" placeholder="Tìm theo mã NXB, tên NXB, địa chỉ..." />
                </div>
            </div>
            <div class="table-responsive">
                <table class="table align-middle small">
                    <thead>
                        <tr>
                            <th>Mã NXB</th>
                            <th>Tên Nhà xuất bản</th>
                            <th>Địa chỉ</th>
                            <th class="text-end">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="nxb in danhSachPhanTrang" :key="nxb._id">
                            <td class="fw-semibold">{{ nxb.maNXB }}</td>
                            <td class="fw-bold text-chinh">{{ nxb.tenNXB }}</td>
                            <td>{{ nxb.diaChi }}</td>
                            <td class="text-end text-nowrap">
                                <button class="btn btn-outline-primary btn-sm me-1" data-bs-toggle="modal" data-bs-target="#modalNXB" @click="moFormSua(nxb)" title="Sửa">
                                    <i class="fa-solid fa-pen-to-square me-1"></i> Sửa
                                </button>
                                <button class="btn btn-outline-danger btn-sm" @click="xoa(nxb._id)" title="Xóa">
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

        <div class="modal fade" id="modalNXB" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header border-0 px-4 pt-4">
                        <h5 class="modal-title fw-bold text-chinh">{{ dangSua ? 'Cập nhật NXB' : 'Thêm NXB mới' }}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" id="dongModalNXB"></button>
                    </div>
                    <form @submit.prevent="luu">
                        <div class="modal-body px-4 d-grid gap-2">
                            <input v-model="form.maNXB" class="form-control" placeholder="Mã NXB" required />
                            <input v-model="form.tenNXB" class="form-control" placeholder="Tên NXB" required />
                            <input v-model="form.diaChi" class="form-control" placeholder="Địa chỉ" required />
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
import nhaXuatBanService from '../../dich-vu/nhaXuatBanService';
import PhanTrangBang from '../../thanh-phan/PhanTrangBang.vue';
import { thongBaoThanhCong, thongBaoLoi, xacNhanHanhDong } from '../../tien-ich/thongBao';

const danhSach = ref([]);
const tuKhoa = ref('');
const trangHienTai = ref(1);
const gioiHan = ref(10);
const danhSachLoc = computed(() => {
    const kw = tuKhoa.value.trim().toLowerCase();
    if (!kw) return danhSach.value;
    return danhSach.value.filter((nxb) =>
        [nxb.maNXB, nxb.tenNXB, nxb.diaChi].some((v) => v?.toLowerCase().includes(kw))
    );
});
const danhSachPhanTrang = computed(() => {
    const batDau = (trangHienTai.value - 1) * gioiHan.value;
    return danhSachLoc.value.slice(batDau, batDau + gioiHan.value);
});
const dangSua = ref(null);
const form = reactive({ maNXB: '', tenNXB: '', diaChi: '' });

const taiDuLieu = async () => {
    const res = await nhaXuatBanService.layDanhSach();
    danhSach.value = res.duLieu;
};

const moFormThem = () => {
    dangSua.value = null;
    Object.assign(form, { maNXB: '', tenNXB: '', diaChi: '' });
};

const moFormSua = (nxb) => {
    dangSua.value = nxb._id;
    Object.assign(form, nxb);
};

const luu = async () => {
    try {
        if (dangSua.value) await nhaXuatBanService.capNhat(dangSua.value, form);
        else await nhaXuatBanService.taoMoi(form);
        thongBaoThanhCong('Lưu NXB thành công!');
        document.getElementById('dongModalNXB')?.click();
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const xoa = async (id) => {
    if (!(await xacNhanHanhDong('Xóa NXB này?'))) return;
    try {
        await nhaXuatBanService.xoa(id);
        thongBaoThanhCong('Đã xóa NXB.');
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

onMounted(taiDuLieu);
</script>
