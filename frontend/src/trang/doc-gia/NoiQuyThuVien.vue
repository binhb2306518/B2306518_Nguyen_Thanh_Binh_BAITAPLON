<template>
    <div class="container py-4">
        <div class="text-center mb-4">
            <span class="nhan-muc-chinh mb-2"><i class="bi bi-file-earmark-ruled"></i> QUY ĐỊNH CHÍNH THỨC</span>
            <h2 class="fw-bold text-chinh">Nội Quy Mượn Trả Sách Thư Viện</h2>
            <p class="text-phu small">Áp dụng thống nhất cho toàn bộ Độc giả hạng Thường và hạng VIP</p>
        </div>

        <!-- Bang so sanh hang the -->
        <div class="card p-4 mb-4">
            <h5 class="fw-bold text-chinh mb-3">1. Quyền lợi & Hạn mức theo Hạng thẻ</h5>
            <div class="table-responsive">
                <table class="table align-middle">
                    <thead>
                        <tr>
                            <th>Tiêu chí quy định</th>
                            <th>Hạng Thường</th>
                            <th>Hạng VIP</th>
                            <th>Ghi chú áp dụng</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="fw-semibold">Số sách giữ tối đa</td>
                            <td><span class="badge bg-secondary">5 cuốn</span></td>
                            <td><span class="badge badge-vip">10 cuốn</span></td>
                            <td class="small text-phu">Tính tổng phiếu Chờ duyệt + Đang mượn</td>
                        </tr>
                        <tr>
                            <td class="fw-semibold">Thời hạn mượn mặc định</td>
                            <td>14 ngày</td>
                            <td>30 ngày</td>
                            <td class="small text-phu">Tính từ ngày nhận sách</td>
                        </tr>
                        <tr>
                            <td class="fw-semibold">Số lần gia hạn online</td>
                            <td>1 lần (+7 ngày)</td>
                            <td>2 lần (+7 ngày/lần)</td>
                            <td class="small text-phu">Chỉ gia hạn khi chưa quá hạn trả</td>
                        </tr>
                        <tr>
                            <td class="fw-semibold">Đặt lịch nhận sách trước</td>
                            <td>Tối đa 3 ngày</td>
                            <td>Tối đa 7 ngày</td>
                            <td class="small text-phu">Tự động hủy nếu quá 2 ngày không nhận</td>
                        </tr>
                        <tr>
                            <td class="fw-semibold">Phí phạt trễ hạn</td>
                            <td class="text-danger fw-semibold">2.000đ / ngày</td>
                            <td class="text-success fw-semibold">1.000đ / ngày</td>
                            <td class="small text-phu">VIP được miễn phạt 2 ngày trễ đầu tiên</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="row g-4">
            <div class="col-md-6">
                <div class="card p-4 h-100">
                    <h5 class="fw-bold text-chinh mb-3">
                        <i class="bi bi-award-fill text-nhan me-2"></i> 2. Cơ chế Điểm Uy Tín & Lên VIP
                    </h5>
                    <ul class="list-unstyled d-grid gap-2 small text-phu mb-0">
                        <li><i class="bi bi-plus-circle-fill text-success me-2"></i><strong>+10 điểm:</strong> Trả sách đúng hạn và nguyên vẹn.</li>
                        <li><i class="bi bi-star-fill text-warning me-2"></i><strong>Đạt 100 điểm:</strong> Hệ thống tự động nâng hạng thẻ lên <strong>VIP</strong>.</li>
                        <li><i class="bi bi-dash-circle-fill text-danger me-2"></i><strong>-20 điểm:</strong> Trả sách quá hạn hoặc làm hư hỏng sách.</li>
                        <li><i class="bi bi-x-circle-fill text-secondary me-2"></i><strong>-5 điểm:</strong> Tự hủy phiếu đang chờ duyệt.</li>
                        <li><i class="bi bi-lock-fill text-danger me-2"></i><strong>Khóa thẻ tự động:</strong> Khi có sách quá hạn chưa trả (tự mở lại sau khi hoàn tất trả sách).</li>
                    </ul>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-4 h-100">
                    <h5 class="fw-bold text-chinh mb-3">
                        <i class="bi bi-exclamation-diamond-fill text-danger me-2"></i> 3. Bồi thường hư hỏng / mất sách
                    </h5>
                    <ul class="list-unstyled d-grid gap-2 small text-phu mb-0">
                        <li><i class="bi bi-check-circle-fill text-success me-2"></i><strong>Nguyên vẹn:</strong> Miễn phí bồi thường (0đ).</li>
                        <li><i class="bi bi-bandaid-fill text-warning me-2"></i><strong>Hư hỏng nhẹ</strong> (rách trang, bẩn bìa): Phạt <strong>30%</strong> đơn giá bìa sách.</li>
                        <li><i class="bi bi-trash-fill text-danger me-2"></i><strong>Hư hỏng nặng / Mất sách:</strong> Phạt <strong>300%</strong> đơn giá bìa sách để nhập bổ sung tài liệu mới.</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>
