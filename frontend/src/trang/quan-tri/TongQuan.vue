<template>
    <div>
        <h3 class="fw-bold text-chinh mb-4">Màn Hình Quản Trị Hệ Thống</h3>

        <!-- 4 The KPI tuong tac -->
        <div class="row g-3 mb-4" v-if="duLieu" data-aos="fade-up">
            <div class="col-6 col-xl-3">
                <div class="card kpi-card p-3" style="border-left-color: #0F4C5C; cursor: pointer;" @click="router.push('/quan-tri/sach')">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <div class="small fw-bold text-chinh text-uppercase mb-1">Tổng đầu sách</div>
                            <div class="fs-3 fw-bold"><span ref="kpiDauSachRef">{{ duLieu.tongDauSach }}</span> <span class="fs-6 fw-normal text-phu">đầu sách</span></div>
                        </div>
                        <div class="kpi-icon bg-primary bg-opacity-10 text-chinh">
                            <i class="bi bi-journal-bookmark-fill"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-6 col-xl-3">
                <div class="card kpi-card p-3" style="border-left-color: #16A34A; cursor: pointer;" @click="router.push('/quan-tri/sach')">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <div class="small fw-bold text-success text-uppercase mb-1">Bản in trong kho</div>
                            <div class="fs-3 fw-bold"><span ref="kpiBanInRef">{{ duLieu.tongBanIn }}</span> <span class="fs-6 fw-normal text-phu">quyển</span></div>
                        </div>
                        <div class="kpi-icon bg-success bg-opacity-10 text-success">
                            <i class="bi bi-stack"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-6 col-xl-3">
                <div class="card kpi-card p-3" style="border-left-color: #E38B29; cursor: pointer;" @click="router.push('/quan-tri/muon-tra?trangThai=DangMuon')">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <div class="small fw-bold text-nhan text-uppercase mb-1">Đang mượn</div>
                            <div class="fs-3 fw-bold"><span ref="kpiDangMuonRef">{{ duLieu.soPhieuDangMuon }}</span> <span class="fs-6 fw-normal text-phu">phiếu</span></div>
                        </div>
                        <div class="kpi-icon bg-warning bg-opacity-10 text-nhan">
                            <i class="bi bi-arrow-left-right"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-6 col-xl-3">
                <div
                    class="card kpi-card p-3"
                    :class="{ 'canh-bao-nhap-nhay': duLieu.soPhieuQuaHan > 0 }"
                    style="border-left-color: #DC2626; cursor: pointer;"
                    @click="router.push('/quan-tri/muon-tra?trangThai=QuaHan')"
                >
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <div class="small fw-bold text-danger text-uppercase mb-1">Phiếu quá hạn</div>
                            <div class="fs-3 fw-bold text-danger"><span ref="kpiQuaHanRef">{{ duLieu.soPhieuQuaHan }}</span> <span class="fs-6 fw-normal text-phu">phiếu</span></div>
                        </div>
                        <div class="kpi-icon bg-danger bg-opacity-10 text-danger">
                            <i class="bi bi-exclamation-triangle-fill"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2 Bieu do song song -->
        <div class="row g-4">
            <div class="col-lg-7">
                <div class="card p-4 h-100">
                    <h6 class="fw-bold text-chinh mb-3">
                        <i class="bi bi-bar-chart-fill me-2 text-nhan"></i> Top 5 Sách Được Mượn Nhiều Nhất
                    </h6>
                    <canvas ref="bieuDoCotRef" height="140"></canvas>
                </div>
            </div>
            <div class="col-lg-5">
                <div class="card p-4 h-100">
                    <h6 class="fw-bold text-chinh mb-3">
                        <i class="bi bi-pie-chart-fill me-2 text-nhan"></i> Tỷ Lệ Trạng Thái Phiếu Mượn
                    </h6>
                    <canvas ref="bieuDoTronRef" height="180"></canvas>
                    <div class="mt-3 pt-3 border-top d-grid gap-2 small text-phu" v-if="duLieu">
                        <div class="d-flex justify-content-between" style="cursor: pointer;" @click="router.push('/quan-tri/muon-tra?trangThai=ChoDuyet')">
                            <span>Chờ duyệt</span>
                            <strong class="text-warning">{{ duLieu.soPhieuChoDuyet }}</strong>
                        </div>
                        <div class="d-flex justify-content-between" style="cursor: pointer;" @click="router.push('/quan-tri/doc-gia')">
                            <span>Tổng độc giả</span>
                            <strong class="text-chinh">{{ duLieu.tongDocGia }}</strong>
                        </div>
                        <div
                            class="d-flex justify-content-between text-danger fw-semibold"
                            style="cursor: pointer;"
                            data-bs-toggle="modal"
                            data-bs-target="#modalSapHetHang"
                        >
                            <span>Sách sắp hết hàng (≤ 5 quyển)</span>
                            <strong>{{ duLieu.soSachSapHetHang || 0 }} đầu sách →</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal thong ke sach sap het hang -->
        <div class="modal fade" id="modalSapHetHang" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content">
                    <div class="modal-header border-0 px-4 pt-4">
                        <h5 class="modal-title fw-bold text-danger">
                            <i class="bi bi-exclamation-circle me-2"></i> Danh sách Sách sắp hết hàng (≤ 5 quyển)
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body px-4 pb-4">
                        <div v-if="!duLieu?.sachSapHetHang?.length" class="text-center text-phu py-3">
                            Tất cả đầu sách đều còn đủ số lượng trong kho.
                        </div>
                        <table v-else class="table table-sm align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Mã sách</th>
                                    <th>Tên sách</th>
                                    <th class="text-end">Còn lại</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="s in duLieu.sachSapHetHang" :key="s._id">
                                    <td class="fw-semibold">{{ s.maSach }}</td>
                                    <td>{{ s.tenSach }}</td>
                                    <td class="text-end"><span class="badge bg-danger">{{ s.soQuyen }} quyển</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import Chart from 'chart.js/auto';
import { CountUp } from 'countup.js';
import thongKeService from '../../dich-vu/thongKeService';

const router = useRouter();

const duLieu = ref(null);
const bieuDoCotRef = ref(null);
const bieuDoTronRef = ref(null);
const kpiDauSachRef = ref(null);
const kpiBanInRef = ref(null);
const kpiDangMuonRef = ref(null);
const kpiQuaHanRef = ref(null);

onMounted(async () => {
    const res = await thongKeService.layTongQuan();
    duLieu.value = res.duLieu;
    await nextTick();

    if (kpiDauSachRef.value) new CountUp(kpiDauSachRef.value, duLieu.value.tongDauSach, { duration: 1 }).start();
    if (kpiBanInRef.value) new CountUp(kpiBanInRef.value, duLieu.value.tongBanIn, { duration: 1 }).start();
    if (kpiDangMuonRef.value) new CountUp(kpiDangMuonRef.value, duLieu.value.soPhieuDangMuon, { duration: 1 }).start();
    if (kpiQuaHanRef.value) new CountUp(kpiQuaHanRef.value, duLieu.value.soPhieuQuaHan, { duration: 1 }).start();

    if (bieuDoCotRef.value && duLieu.value.topSachMuonNhieu.length > 0) {
        new Chart(bieuDoCotRef.value, {
            type: 'bar',
            data: {
                labels: duLieu.value.topSachMuonNhieu.map((s) => s.tenSach),
                datasets: [
                    {
                        label: 'Số lượt mượn',
                        data: duLieu.value.topSachMuonNhieu.map((s) => s.soLuotMuon),
                        backgroundColor: '#0F4C5C',
                        borderRadius: 8
                    }
                ]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    }

    if (bieuDoTronRef.value && duLieu.value.thongKeTrangThai.length > 0) {
        new Chart(bieuDoTronRef.value, {
            type: 'doughnut',
            data: {
                labels: duLieu.value.thongKeTrangThai.map((t) => t._id),
                datasets: [
                    {
                        data: duLieu.value.thongKeTrangThai.map((t) => t.soLuong),
                        backgroundColor: ['#0F4C5C', '#E38B29', '#16A34A', '#DC2626', '#64748B']
                    }
                ]
            },
            options: { responsive: true }
        });
    }
});
</script>
