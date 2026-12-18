# Giao diện Noel có công tắc bật/tắt (18/12/2026)

Bật/tắt ở: **Quản trị → tab Cài đặt (Liên hệ) → thẻ "🎄 Giao diện Noel"** (chỉ Admin chính; Admin phụ không thấy).
- Bật: toàn web đổi sang màu đỏ Noel, nền hoạ tiết Noel, 4 danh mục dùng ảnh Noel. Khách đang mở web thấy đổi ngay, không cần tải lại.
- Tắt: web về giao diện xanh như cũ. Hết Noel chỉ cần tắt công tắc, KHÔNG phải sửa code.

## Cách hoạt động
- Công tắc lưu ở Firestore `settings/app.xmasOn` (true/false). Không cần sửa firestore.rules / Apps Script (Admin chính vốn đã được ghi settings/app).
- Khi bật, `<html>` có class `xmas`; toàn bộ giao diện Noel nằm trong `xmas.css` và chỉ áp dụng khi có class này.
- Trình duyệt nhớ trạng thái ở localStorage `lt_xmas` để lần mở sau hiện đúng ngay, không bị nháy xanh → đỏ.

## File thay đổi
- Mới: `xmas.css`, `bg-xmas.jpg` (nền), `xmas-food.webp`, `xmas-fresh.webp`, `xmas-fashion.webp`, `xmas-other.webp` (4 danh mục).
- Sửa: `index.html`, `app.js`, `admin.js`, `quanly.js`, `quanly.html` (chỉ đổi số phiên bản để trình duyệt tải bản mới).
Đẩy toàn bộ lên GitHub (ghi đè), rồi vào Quản trị bật công tắc.

## Muốn đổi ảnh Noel sau này
Thay file `xmas-*.webp` (224x224, nền trong suốt bo góc) và `bg-xmas.jpg` bằng ảnh mới cùng tên.

## Cập nhật: danh mục gọn hơn + ông già Noel trên quán
- Khối 4 danh mục thu nhỏ (icon 52px).
- Mỗi quán trong danh sách và thẻ "Hôm nay ăn gì?" có 1 ông già Noel (`santa-1..7.webp`, xoay vòng theo thứ tự quán, chỉ hiện khi bật Giao diện Noel). Muốn đổi hình: thay file `santa-N.webp` cùng tên.
