<template>
    <div>
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3 class="fw-bold text-chinh mb-0">Quản Lý Nhân Viên (Admin)</h3>
            <button class="btn btn-chinh" data-bs-toggle="modal" data-bs-target="#modalNV" @click="moFormThem">
                <i class="bi bi-plus-lg me-1"></i> Thêm Nhân viên
            </button>
        </div>

        <div class="card p-3">
            <div class="row g-2 mb-3">
                <div class="col-md-6">
                    <input v-model="tuKhoa" class="form-control form-control-sm" placeholder="Tìm theo MSNV, họ tên, số điện thoại..." />
                </div>
                <div class="col-md-3">
                    <select v-model="chucVuLoc" class="form-select form-select-sm">
                        <option value="">-- Tất cả chức vụ --</option>
                        <option value="Admin">Quản trị viên (Admin)</option>
                        <option value="Thủ thư">Thủ thư</option>
                    </select>
                </div>
            </div>
            <div class="table-responsive">
                <table class="table align-middle small">
                    <thead>
                        <tr>
                            <th>MSNV</th>
                            <th>Họ tên</th>
                            <th>Chức vụ</th>
                            <th>Điện thoại</th>
                            <th class="text-end">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="nv in danhSachPhanTrang" :key="nv._id">
                            <td class="fw-semibold">{{ nv.msnv }}</td>
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <img
                                        v-if="nv.avatar"
                                        :src="nv.avatar"
                                        class="rounded-circle object-fit-cover"
                                        style="width: 30px; height: 30px;"
                                    />
                                    <span class="fw-bold text-chinh">{{ nv.hoTenNV }}</span>
                                </div>
                            </td>
                            <td><span class="badge rounded-pill" :class="nv.chucVu === 'Admin' ? 'bg-danger' : 'bg-primary'">{{ nv.chucVu }}</span></td>
                            <td>{{ nv.soDienThoai }}</td>
                            <td class="text-end text-nowrap">
                                <button class="btn btn-outline-danger btn-sm" @click="xoa(nv._id)" title="Xóa">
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

        <div class="modal fade" id="modalNV" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header border-0 px-4 pt-4">
                        <h5 class="modal-title fw-bold text-chinh">Thêm Nhân viên mới</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" id="dongModalNV"></button>
                    </div>
                    <form @submit.prevent="luu">
                        <div class="modal-body px-4 d-grid gap-2">
                            <input v-model="form.msnv" class="form-control" placeholder="MSNV (VD: NV03)" required />
                            <input v-model="form.hoTenNV" class="form-control" placeholder="Họ tên" required />
                            <OInputMatKhau v-model="form.password" placeholder="Mật khẩu" required />
                            <select v-model="form.chucVu" class="form-select">
                                <option value="Thủ thư">Thủ thư</option>
                                <option value="Admin">Admin</option>
                            </select>
                            <input v-model="form.soDienThoai" class="form-control" placeholder="Số điện thoại" />
                        </div>
                        <div class="modal-footer border-0 px-4 pb-4">
                            <button type="submit" class="btn btn-chinh">Tạo tài khoản</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import nhanVienService from '../../dich-vu/nhanVienService';
import PhanTrangBang from '../../thanh-phan/PhanTrangBang.vue';
import OInputMatKhau from '../../thanh-phan/OInputMatKhau.vue';
import { thongBaoThanhCong, thongBaoLoi, xacNhanHanhDong } from '../../tien-ich/thongBao';

const danhSach = ref([]);
const tuKhoa = ref('');
const chucVuLoc = ref('');
const trangHienTai = ref(1);
const gioiHan = ref(10);
const danhSachLoc = computed(() => {
    const kw = tuKhoa.value.trim().toLowerCase();
    return danhSach.value.filter((nv) => {
        const khopCV = !chucVuLoc.value || nv.chucVu === chucVuLoc.value;
        const khopKW = !kw || [nv.msnv, nv.hoTenNV, nv.soDienThoai].some((v) => v?.toLowerCase().includes(kw));
        return khopCV && khopKW;
    });
});
const danhSachPhanTrang = computed(() => {
    const batDau = (trangHienTai.value - 1) * gioiHan.value;
    return danhSachLoc.value.slice(batDau, batDau + gioiHan.value);
});
const form = reactive({ msnv: '', hoTenNV: '', password: '', chucVu: 'Thủ thư', soDienThoai: '' });

const taiDuLieu = async () => {
    const res = await nhanVienService.layDanhSach();
    danhSach.value = res.duLieu;
};

const moFormThem = () => {
    Object.assign(form, { msnv: '', hoTenNV: '', password: '', chucVu: 'Thủ thư', soDienThoai: '' });
};

const luu = async () => {
    try {
        await nhanVienService.taoMoi(form);
        thongBaoThanhCong('Thêm nhân viên thành công!');
        document.getElementById('dongModalNV')?.click();
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

const xoa = async (id) => {
    if (!(await xacNhanHanhDong('Xóa nhân viên này?'))) return;
    try {
        await nhanVienService.xoa(id);
        thongBaoThanhCong('Đã xóa nhân viên.');
        taiDuLieu();
    } catch (err) {
        thongBaoLoi(err.message);
    }
};

onMounted(taiDuLieu);
</script>
