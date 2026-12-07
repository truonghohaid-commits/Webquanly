# Acme People

Giao diện quản lý nhân sự xây dựng bằng Next.js 14, React và TypeScript. Hiện tại ứng dụng dùng dữ liệu mẫu trong `lib/data.ts`; chưa kết nối cơ sở dữ liệu hoặc lưu thay đổi từ biểu mẫu.

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Trang chủ sẽ chuyển đến `/dashboard`.

## Các trang

- `/dashboard` — tổng quan nhân sự, phân bổ phòng ban và hoạt động gần đây.
- `/employees` — danh sách nhân viên, tìm kiếm và lọc theo trạng thái.
- `/departments` — cơ cấu và thành viên các phòng ban.
- `/attendance` — bảng chấm công mẫu.

## Build production

```bash
npm run build
npm start
```

Có thể chạy bằng Docker với `docker compose up --build`. Muốn triển khai công khai, hãy cấu hình domain và HTTPS trong `nginx.conf` trước khi đưa dịch vụ lên máy chủ.
