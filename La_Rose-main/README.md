# La Rosé Hotel — Frontend

Giao diện web đặt phòng và quản trị khách sạn La Rosé, được xây dựng bằng React và Vite.

## Chức năng chính

- Trang giới thiệu khách sạn và danh sách phòng.
- Tìm kiếm, lọc và xem thông tin phòng.
- Đặt phòng, lựa chọn phương thức thanh toán và xử lý luồng VNPay.
- Đăng ký, đăng nhập, xác thực email và quản lý hồ sơ.
- Xem lịch sử đặt phòng, đánh giá và tải ảnh/video lên.
- Khu vực quản trị: thống kê, phòng, đặt phòng, khách hàng, dịch vụ, đánh giá và thanh toán.
- Có sẵn logic báo cáo thống kê Excel (nút Excel hiện vẫn được giữ ở trạng thái tắt trong giao diện) và báo cáo VAT.

## Công nghệ

- React 19
- Vite 7
- React Router
- Tailwind CSS 4
- Axios
- Chart.js
- `xlsx-js-style` cho báo cáo Excel

## Yêu cầu

- Node.js phiên bản tương thích với Vite 7.
- npm.
- Backend Spring Boot của La Rosé Hotel đang hoạt động và có thể truy cập từ frontend.

## Cài đặt và chạy local

1. Cài dependencies:

   ```bash
   npm ci
   ```

2. Tạo file môi trường local từ mẫu:

   ```bash
   cp .env.example .env
   ```

   Trên Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Mở `.env` và cấu hình địa chỉ backend:

   ```dotenv
   VITE_API_BASE_URL=http://localhost:8080
   ```

   Giá trị này là địa chỉ gốc của backend, không thêm `/api` ở cuối. Khi triển khai production, thay bằng domain HTTPS của backend.

4. Chạy frontend:

   ```bash
   npm run dev
   ```

## Kiểm tra và build

```bash
npm run lint
npm run build
npm run preview
```

Thư mục build production là `dist/`.

## Cấu hình triển khai

- Thiết lập biến môi trường `VITE_API_BASE_URL` trong môi trường build.
- Cấu hình backend cho phép CORS từ domain frontend.
- Cấu hình domain frontend và backend bằng HTTPS.
- Không commit `.env`, access token, mật khẩu, API secret hoặc thông tin tài khoản thật lên Git.
- Các khóa bí mật của Cloudinary, VNPay, SMTP, JWT và cơ sở dữ liệu phải được cấu hình ở backend, không đặt trong biến `VITE_*`.

## Cấu trúc thư mục

```text
src/
├── admin/       # Giao diện và dịch vụ quản trị
├── assets/      # Hình ảnh, tài nguyên giao diện
├── components/  # Thành phần dùng chung
├── config/      # Cấu hình frontend
├── contexts/    # React context
├── layouts/     # Bố cục trang
├── pages/       # Các trang khách hàng
├── services/    # Gọi API backend
└── utils/       # Tiện ích
```

## Ghi chú

Repository này chứa mã nguồn frontend. Backend Spring Boot và cấu hình triển khai cơ sở dữ liệu được quản lý riêng.
