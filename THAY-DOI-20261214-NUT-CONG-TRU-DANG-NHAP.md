# Thay đổi 14/12/2026

Các file sửa: `app.js`, `style.css`, `index.html` (chỉ đổi số phiên bản ?v=). Không đổi Firestore rules, `fb.js` hay Apps Script.

1. **Nút + / − trong bảng "Xác nhận đơn hàng"** (và bảng "Gửi yêu cầu tư vấn" của cửa hàng thời trang): tăng / giảm số lượng từng món ngay trong bảng, tiền tự tính lại. Giảm về 0 thì món bị bỏ; hết món thì bảng tự đóng.
2. **Đăng nhập và Đăng ký tách thành 2 trang riêng**: `#login` và `#register`, mỗi trang chỉ có 1 biểu mẫu, có link chuyển qua lại. Trang đăng nhập/đăng ký ẩn nút Zalo, Tải App cho khỏi che.
3. **Mở link quán từ Facebook → chọn món → Đặt món → đăng nhập/đăng ký → về TRANG CHỦ và hiện luôn bảng xác nhận đơn** (không phải vào lại quán).
4. **Thanh giỏ hàng nổi ở trang chủ** (món + tổng tiền, bấm để mở lại bảng đặt món, nút ✕ để xóa giỏ).
5. Giỏ hàng được nhớ trong máy 12 giờ (theo tên món), tải lại trang vẫn còn.
6. **Trang quán gọn lại**: ảnh bìa thấp hơn (230px → 148px), logo, tên, đánh giá, giờ mở cửa, nút Đặt nhóm / Chia sẻ nhỏ gọn hơn để thanh Danh mục + thực đơn lên cao, không bị đẩy xuống dưới. Chỉ sửa style.css.
