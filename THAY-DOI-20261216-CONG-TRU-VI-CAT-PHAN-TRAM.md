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
