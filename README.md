# Thanh Bình – Personal Library

Ứng dụng web quản lý mượn – trả sách trực tuyến, xây dựng trong khuôn khổ học phần CT449. Hệ thống có giao diện dành cho độc giả và khu vực quản trị dành cho nhân viên thư viện.

## Thông tin người thực hiện

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Nguyễn Thanh Bình |
| Mã số sinh viên | B2306518 |
| Học phần | CT449 – Phát triển ứng dụng web |

## Chức năng chính

- Tra cứu, lọc và xem thông tin sách; quản lý danh sách yêu thích và túi sách muốn mượn.
- Đăng ký, đăng nhập, quản lý hồ sơ và theo dõi lịch sử mượn – trả.
- Hỗ trợ nhân viên quản lý sách, nhà xuất bản, độc giả, nhân viên và xử lý phiếu mượn – trả.
- Cung cấp trang tổng quan và thống kê phục vụ quản lý thư viện.

## Công nghệ sử dụng

- **Frontend:** Vue 3, Vue Router, Pinia, Vite, Bootstrap.
- **Backend:** Node.js, Express.js, Mongoose, JWT.
- **Cơ sở dữ liệu:** MongoDB.

## Cấu trúc dự án

```text
.
├── backend/       # API Express và mã nguồn máy chủ
├── frontend/      # Ứng dụng Vue/Vite
├── TaiLieu/       # Tài liệu đồ án
├── BC.md          # Báo cáo đồ án
└── README.md
```

## Yêu cầu

- Git.
- Node.js 20 LTS (khuyến nghị) và npm.
- MongoDB chạy trên máy hoặc một MongoDB Atlas URI có quyền truy cập.

## Lấy mã nguồn từ GitHub

Thay `YOUR_GITHUB_USERNAME` và `YOUR_REPOSITORY` bằng tài khoản và tên repository thực tế. Repository hiện chưa có GitHub remote được cấu hình trong bản làm việc này.

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

Nếu repository riêng tư, tài khoản GitHub của bạn cần được cấp quyền truy cập.

## Cấu hình và chạy ứng dụng

### 1. Cấu hình Backend

Tạo tệp `backend/.env` trên máy của bạn (không đưa tệp này lên GitHub), rồi khai báo:

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/quan_ly_muon_sach
JWT_SECRET=thay-bang-chuoi-bi-mat-ngau-nhien-cua-ban
JWT_EXPIRES_IN=7d
```

Nếu sử dụng MongoDB Atlas, thay giá trị `MONGODB_URI` bằng connection string của cụm MongoDB. Hãy dùng một giá trị `JWT_SECRET` riêng, đủ khó đoán; không sử dụng giá trị mẫu trong môi trường triển khai công khai.

Mở terminal thứ nhất tại thư mục dự án và chạy:

```bash
cd backend
npm ci
npm run dev
```

Backend mặc định chạy tại `http://localhost:5000`. Có thể kiểm tra API tại `http://localhost:5000/api/health`.

### 2. Cài đặt dữ liệu mẫu (tùy chọn)

Nếu cần dữ liệu minh họa, chỉ chạy lệnh sau với cơ sở dữ liệu thử nghiệm có thể xóa:

```bash
cd backend
npm run seed
```

**Cảnh báo:** script seed xóa dữ liệu hiện có trong các collection trước khi tạo dữ liệu mẫu. Script cũng chứa đường dẫn ảnh tuyệt đối từ máy phát triển, vì vậy ảnh mẫu có thể không hiển thị sau khi clone sang máy khác.

### 3. Chạy Frontend

Mở terminal thứ hai tại thư mục dự án:

```bash
cd frontend
npm ci
npm run dev
```

Mở địa chỉ `http://localhost:5173` trên trình duyệt. Frontend mặc định gọi API tại `http://localhost:5000/api`; nếu đổi địa chỉ backend, đặt biến `VITE_API_URL` trong `frontend/.env.local`, ví dụ:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

### 4. Build Frontend

```bash
cd frontend
npm run build
```

Các tệp build được tạo trong `frontend/dist/`.

## Lưu ý bảo mật

- Không chia sẻ hoặc commit `backend/.env`, connection string MongoDB hay JWT secret.
- Đổi `JWT_SECRET` mặc định bằng một chuỗi ngẫu nhiên riêng trước khi triển khai.
- Không chạy script seed trên cơ sở dữ liệu đang có dữ liệu cần giữ.
