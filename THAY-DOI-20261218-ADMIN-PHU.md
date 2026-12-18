# Admin phụ (role `subadmin`) – 18/12/2026

Quyền: xem + đổi TRẠNG THÁI đơn hàng, xử lý Gọi ship (nhận/tạo đơn/hoàn thành/hủy), bật/tắt Bảo trì, bật/tắt + chỉnh Phụ phí thời tiết.
Admin phụ đồng thời là shipper: có ô chuyển giao diện Admin phụ / Shipper, bật ONLINE, nhận đơn, giao đơn, ví tài xế, rút tiền như shipper. Gán Zalo ID cho họ ở tab Người dùng → nhóm Admin phụ để nhận báo đơn.
Không có: doanh thu, ví, rút tiền, người dùng, cửa hàng, khuyến mãi, xác nhận chuyển khoản, đổi phí ship, xóa đơn.

## Cách cấp
Đăng nhập Admin → tab Người dùng → chọn người (khách đã đăng ký) → ô "Vai trò" chọn **Admin phụ**. Họ đăng nhập tại quanly.html như thường.

## Cần triển khai 3 nơi
1. Web: đẩy toàn bộ thư mục này lên GitHub.
2. Firestore → Rules: dán file `firestore.rules` → Publish.
3. Apps Script: dán `AppsScript-Code.gs.txt` → Deploy → Manage deployments → Edit → New version.

## Thưởng mỗi đơn cho shipper
Admin → tab Liên hệ → thẻ "🎁 Thưởng mỗi đơn cho shipper": bật/tắt + nhập số tiền (tối đa 100.000đ). Khi shipper hoàn thành đơn hàng hoặc yêu cầu Gọi ship, số thưởng đang áp dụng được ghi cố định vào đơn (trường `shipBonus`) và cộng vào ví shipper; Admin thấy ở tab Ví tài xế. Đổi mức sau này không ảnh hưởng đơn cũ. Admin phụ chỉ bật/tắt được Bảo trì + Phụ phí thời tiết, KHÔNG chỉnh được thưởng.
Sheet tự thêm cột: DonHang.shipBonus, GoiShip.shipperUid + shipBonus.
