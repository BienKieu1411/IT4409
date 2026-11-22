# React CRUD · Assignment 06

Ứng dụng React quản lý danh sách người dùng cho học phần IT4409.

## Chạy tại máy

```sh
npm install
npm run dev
```

## Tạo bản production

```sh
npm run build
cp -R dist/. ../
```

Vite xuất trang tĩnh vào `dist/`. Lệnh `cp` chép bản build vào thư mục `Assignment_06/` để GitHub Pages phục vụ tại `/Assignment_06/`. Báo cáo HTML nằm tại `public/report.html` và được đưa vào bản build.

Ứng dụng tải dữ liệu mẫu từ JSONPlaceholder. Các thay đổi CRUD được giữ trong state hiện tại của trang, không lưu vào API.
