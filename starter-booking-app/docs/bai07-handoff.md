# Bài 7 — Lịch theo phòng

## Lời giao cho hội thoại mới

Trong `starter-booking-app`, đọc `AGENTS.md` và ba màn hiện có. Thêm màn **Lịch theo phòng** cho lễ tân: chọn một phòng từ API, xem tên người đặt, nội dung, ngày và giờ của các lịch chưa hủy theo thứ tự ngày rồi giờ. Phòng không có lịch phải có lời nhắn. Giữ kiểu giao diện và định dạng ngày giờ như Lịch của tôi. Đây là màn chỉ xem, không thêm sửa/hủy. Kiểm tra từng dòng `AGENTS.md` bằng thao tác trên web, rồi mở lại Phòng họp, Đặt phòng, Lịch của tôi.

## Đối chiếu từng dòng AGENTS.md

| Dòng quy ước | Đạt | Đã bấm / bằng chứng |
|---|---|---|
| Nút điều hướng và tiêu đề | Đạt | Bấm `Lịch theo phòng`; [ảnh màn mới](../evidence/after-schedule-room-1.png) có tiêu đề và nút đang chọn. |
| Phòng từ `GET /api/rooms` | Đạt | Mở dropdown, chọn Sen, Trúc, Mai; so [API](../evidence/api-rooms.json) và ảnh phòng 1–3. |
| Lịch từ `GET /api/bookings` | Đạt | So tên, người đặt, ngày giờ trong [API](../evidence/api-bookings.json) với ảnh phòng 1–3. |
| Chỉ lịch phòng đang chọn | Đạt | Bấm từng option; Sen hiện `Họp nhóm tuần`, Trúc `Phỏng vấn`, Mai `Demo cho khách`, không lẫn phòng. |
| Chỉ lịch chưa hủy | Đạt | Tạo tạm lịch `LỊCH ĐÃ HỦY - KHÔNG HIỆN` ở Sen; [ảnh Sen](../evidence/after-schedule-room-1.png) không có lịch này. API cũng không trả lịch hủy. |
| Xếp ngày rồi giờ | Đạt | Tạo tạm lịch 08:00 ngày 14/12 và 11:00 ngày 15/12; ảnh Sen cho thứ tự 08:00, 09:00, rồi ngày 15/12. |
| Phòng trống có lời nhắn | Đạt | Tạo tạm phòng số 4 không có lịch, chọn phòng đó; [ảnh phòng trống](../evidence/after-schedule-room-4.png) hiện `Phòng này chưa có lịch đặt.` |
| Định dạng ngày giờ như Lịch của tôi | Đạt | So [ảnh Lịch của tôi](../evidence/before-my-bookings.png) và ảnh Sen: cùng kiểu `Thứ Hai, 14/12 · 09:00–10:00`. |
| Chỉ xem, không sửa/hủy | Đạt | Mở màn mới với cả bốn phòng; không có nút sửa/hủy trong ảnh, kiểm DOM có 0 nút hành động trong màn mới. |
| Kiểm ba màn cũ | Đạt | Bấm lại [Phòng họp](../evidence/before-rooms.png), [Đặt phòng](../evidence/before-booking.png), [Lịch của tôi](../evidence/before-my-bookings.png); cả ba tải nội dung. |

## Giải thích của em

Em viết quy ước từ nhu cầu lễ tân và cách ba màn cũ đã dùng API, thẻ lịch, định dạng `Thứ ..., dd/mm · hh:mm–hh:mm`. Màn mới lọc theo ID phòng trên dữ liệu lịch chưa hủy do API trả về, sắp theo ngày và giờ trước khi render. Em thêm dữ liệu kiểm thử tạm để chứng minh thứ tự, lịch hủy và phòng trống; sau khi chụp đã xóa dữ liệu tạm. Ảnh `before-*` là ba màn cũ trước khi bấm sang màn mới trong cùng lượt kiểm; không phải ảnh của bản code trước khi thêm tính năng. Build đạt.
