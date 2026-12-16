# Thay đổi 16/12/2026 – Cộng/trừ ví quán + Cắt % đơn hàng hàng loạt

**Admin → 🏪 Ví quán**
- Bảng "Số dư từng quán" giờ hiện **mọi quán** (kể cả quán chưa có tiền tài trợ), thêm cột **Admin ±**, nút **±** cuối mỗi dòng và nút **➕➖ Cộng / trừ ví**.
- Cộng / trừ: chọn quán, Cộng hay Trừ, số tiền (>= 1.000đ), **ghi chú bắt buộc** (quán thấy lý do). Có hộp xác nhận trước khi lưu.
- **✂️ Cắt % hàng loạt**: nhập %, khoảng ngày, tích chọn quán → hệ thống tính `% × doanh thu quán` (đúng số quán thấy ở tab Doanh thu, đơn đã giao trong khoảng ngày) và trừ vào ví tất cả quán đã chọn. Có xem trước từng quán. Cắt lại đúng kỳ đó cho cùng quán thì **ghi đè, không trừ đôi**.
- Mục **Lịch sử cộng / trừ / cắt %** + nút Xóa để hoàn tác.
- Số dư = tài trợ + Admin ± − đã chuyển − đang chờ (có thể âm nếu bị cắt nhiều hơn số tiền trong ví).

**Nhà bán hàng → Ví**: thêm thẻ "Admin cộng / trừ" và danh sách các dòng cộng/trừ/cắt % kèm ghi chú. Số dư rút được = max(0, tài trợ + Admin ± − đã rút).

**Đưa lên (2 bước):**
1. **Firestore Rules:** dán toàn bộ `firestore.rules` mới → Publish (thêm collection `walletAdj`: Admin ghi, quán chỉ đọc của mình).
2. **GitHub:** chép đè các file, đợi ~1 phút, Ctrl+F5. Không cần cập nhật Apps Script.

File đổi: admin.js, seller.js, fb.js, revenue.js (+ đổi số phiên bản ?v= ở các file import).

---
## Bổ sung: Chiết khấu đơn hàng áp dụng MỌI quán + nút chỉnh sửa
- Admin → 🏪 Ví quán → thẻ **💼 Chiết khấu đơn hàng (mọi quán)** → nút **✏️ Chỉnh sửa**: nhập % (0–50, nhập 0 để tắt) và **ngày bắt đầu áp dụng**.
- Mỗi đơn đã giao bị cắt `% × doanh thu quán` và **tự trừ vào ví** quán đó. Mức % tính theo ngày đặt đơn: đổi % chỉ ảnh hưởng đơn từ ngày áp dụng trở đi, đơn cũ giữ nguyên.
- Lưu lịch sử các mốc % (có nút Xóa mốc). Lưu ở `settings/app.commissionHist`, **không cần sửa Firestore Rules / Apps Script**.
- Bảng số dư có thêm cột **Chiết khấu**; tab Ví của quán có thẻ "Chiết khấu đơn hàng (x%)".
- Lưu ý: tính năng "✂️ Cắt % hàng loạt" làm trước đó là cắt thủ công một lần theo kỳ; đã dùng chiết khấu tự động thì đừng cắt thủ công cùng kỳ để khỏi trừ hai lần.

---
## Bổ sung: Khóa quán khi ví thấp
- Admin → 🏪 Ví quán → thẻ **🔒 Khóa quán khi ví thấp** → ✏️ Chỉnh sửa: chọn mức **30.000đ / 40.000đ / 50.000đ** (hoặc nhập mức khác, hoặc Tắt khóa). Có danh sách quán sẽ bị khóa để xác nhận trước khi bật.
- Quán có số dư ví dưới mức → `shops/{id}.walletLock = true`: **ẩn khỏi trang chủ**, **không nhận đơn mới** (chặn cả ở Firestore Rules), trang bán hàng chỉ còn màn hình khóa + hướng dẫn nạp ví (STK + mã QR từ Admin → Liên hệ, hotline/Zalo Admin).
- Quán nạp tiền → Admin bấm **±** để Cộng ví → quán tự được mở lại (cập nhật khi trang Admin đang mở).
- Mỗi quán có cột **Trạng thái** và nút ⭐ **Miễn khóa** (quán luôn hiện dù ví thấp). Nút 🔄 Cập nhật ngay để tính lại tất cả.
- Lưu ý: hệ thống không có máy chủ, việc khóa/mở được tính khi **trang Admin đang mở** (tự cập nhật mỗi khi có đơn/cộng ví/rút tiền mới và khi tải dữ liệu). Nên bật nhiều quán thì cần Admin mở trang quản lý thường xuyên, hoặc bấm Cập nhật ngay.
- Bật khóa sẽ khóa NGAY mọi quán đang có ví dưới mức (kể cả ví 0đ) – xem danh sách trong hộp xác nhận.
- Đưa lên: dán `firestore.rules` mới → Publish; chép đè source GitHub; Ctrl+F5.
