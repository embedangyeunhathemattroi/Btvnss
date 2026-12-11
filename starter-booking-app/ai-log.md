# Nhật ký giao việc — Bài 7

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Trong starter-booking-app, đọc AGENTS.md và ba màn hiện có. Thêm màn Lịch theo phòng cho lễ tân: chọn một phòng từ API, xem tên người đặt, nội dung, ngày và giờ của các lịch chưa hủy theo thứ tự ngày rồi giờ. Phòng không có lịch phải có lời nhắn. Giữ kiểu giao diện và định dạng ngày giờ như Lịch của tôi. Đây là màn chỉ xem, không thêm sửa/hủy. Kiểm tra từng dòng AGENTS.md bằng thao tác trên web, rồi mở lại Phòng họp, Đặt phòng, Lịch của tôi.` | Thêm `RoomSchedule.jsx`, nút điều hướng, `AGENTS.md` 10 quy ước; build đạt. | Bấm ba màn cũ và chụp [Phòng họp](evidence/before-rooms.png), [Đặt phòng](evidence/before-booking.png), [Lịch của tôi](evidence/before-my-bookings.png). Chọn lần lượt [Sen](evidence/after-schedule-room-1.png), [Trúc](evidence/after-schedule-room-2.png), [Mai](evidence/after-schedule-room-3.png), [phòng trống](evidence/after-schedule-room-4.png). Đối chiếu [API phòng](evidence/api-rooms.json) và [API lịch](evidence/api-bookings.json). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Lần bàn giao đầu chỉ ghi `Chờ kiểm trên web`, nên chưa có căn cứ xác nhận thứ tự lịch, trạng thái phòng trống và ba màn cũ.
- Phát hiện bằng cách nào: So bảng đối chiếu cũ với yêu cầu phải ghi thao tác thực tế và ảnh bằng chứng.
- Đã xử lý và kiểm lại ra sao: Chạy web bằng Chrome headless, bấm tất cả các màn và từng lựa chọn phòng. Tạo tạm phòng không có lịch cùng lịch 08:00, 09:00, ngày sau và lịch đã hủy; màn hiển thị đúng thứ tự, không hiện lịch đã hủy, không có nút sửa/hủy. Xóa dữ liệu kiểm thử sau khi chụp; dữ liệu gốc vẫn còn.
