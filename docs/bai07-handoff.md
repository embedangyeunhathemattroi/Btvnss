# Bài 7 — Lịch theo phòng

## Lời giao cho hội thoại mới

Trong `starter-booking-app`, đọc `AGENTS.md` và ba màn hiện có. Thêm màn **Lịch theo phòng** cho lễ tân: chọn một phòng từ API, xem tên người đặt, nội dung, ngày và giờ của các lịch chưa hủy theo thứ tự ngày rồi giờ. Phòng không có lịch phải có lời nhắn. Giữ kiểu giao diện và định dạng ngày giờ như Lịch của tôi. Đây là màn chỉ xem, không thêm sửa/hủy. Kiểm tra từng dòng `AGENTS.md` bằng thao tác trên web, rồi mở lại Phòng họp, Đặt phòng, Lịch của tôi.

## Đối chiếu quy ước

| Dòng | Đạt | Đã bấm / bằng chứng |
|---|---|---|
| Điều hướng và tiêu đề | Chờ kiểm trên web | Nút `Lịch theo phòng`, `TITLES.schedule` trong `src/main.jsx` |
| Phòng từ API | Chờ kiểm trên web | `GET /api/rooms` trong `src/RoomSchedule.jsx`; chọn từng option |
| Lịch từ API | Chờ kiểm trên web | `GET /api/bookings` trong `src/RoomSchedule.jsx` |
| Lọc theo phòng | Chờ kiểm trên web | Chọn Phòng Sen, Trúc, Mai; kiểm các thẻ lịch |
| Bỏ lịch hủy | Chờ kiểm trên web | API `GET /api/bookings` đã lọc `cancelled_at IS NULL` |
| Xếp ngày rồi giờ | Chờ kiểm trên web | Hàm `sort` trong `src/RoomSchedule.jsx` |
| Phòng trống có lời nhắn | Chờ kiểm trên web | Chọn phòng không có lịch; cần dữ liệu kiểm thử |
| Định dạng ngày giờ | Chờ kiểm trên web | `formatDate` giống `src/MyBookings.jsx` |
| Chỉ xem | Chờ kiểm trên web | Màn mới không có nút sửa/hủy |
| Ba màn cũ | Chờ kiểm trên web | Bấm lần lượt Phòng họp, Đặt phòng, Lịch của tôi |

`GET /api/rooms` trả ba phòng Sen, Trúc, Mai; `GET /api/bookings` trả ba lịch chưa hủy theo ngày và giờ; `npm run build` đạt. Chrome và Edge cục bộ crash tiến trình đồ họa trước khi tải trang. Ghi kết quả thao tác thực tế vào cột cuối khi có trình duyệt hoạt động; trạng thái chưa kiểm không được tính là đạt.
