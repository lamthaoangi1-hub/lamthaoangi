# Gọi ship hiện thẳng cho tài xế (04/12/2026)

## Luồng mới
1. Quán nhập SĐT khách (+ thu hộ, ghi chú) → bấm **Gọi tài xế**.
2. Yêu cầu **hiện ngay ở tab "Chờ nhận" của mọi shipper** (thẻ viền xanh "🛵 Gọi ship"), kèm báo Zalo cho shipper đang ONLINE. Admin vẫn nhận Zalo + Gmail để biết.
3. Shipper bấm **Nhận đơn này** (ai bấm trước được; người sau báo "shipper khác vừa nhận").
4. Đơn chuyển sang tab **Đang giao**. Shipper tự **gọi / nhắn Zalo khách xin vị trí**, rồi:
   - dán link Google Maps → **Tạo đơn & đi giao** (tính phí ship theo app, vào thống kê + ví như đơn thường; vị trí khách được lưu cho lần sau), hoặc
   - khách cũ đã có vị trí → **Giao đơn này (dùng vị trí đã lưu)** 1 chạm, hoặc
   - **Hoàn thành** thẳng (không tạo đơn), hoặc **Trả lại** để shipper khác nhận.
5. Quán thấy trạng thái: Đang chờ tài xế nhận → Tài xế đã nhận (kèm tên + SĐT tài xế) → Tài xế đang giao → Đã hoàn thành.

Admin không còn phải xin vị trí khách. Tab "Gọi ship" của Admin vẫn còn để tự xử lý yêu cầu chưa ai nhận.
Quyền "Đội trưởng" không còn cần thiết (mọi shipper đều làm được).

## File thay đổi
- `firestore.rules` (dán lại vào Firebase → Firestore → Rules → Publish)
- Apps Script `Code.gs` (dán lại → Deploy → Manage deployments → Edit → New version)
- Web: `fb.js`, `shipbook.js`, `shipper.js`, `seller.js`, `revenue.js` và đổi số phiên bản `?v=20261204a` ở các file import.

## Thứ tự cập nhật
1. Dán Rules → Publish.
2. Dán Apps Script → Deploy phiên bản mới.
3. Đẩy các file web lên GitHub.
