# Nhật ký giao việc — Bài 5

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit.` | Báo "giống mockup, npm run build thành công"; code chứa 6 phòng mẫu. | So `src/Rooms.jsx` cũ với [GET /api/rooms](evidence/api-rooms.json) và [ảnh mockup](evidence/before-mockup.png): API chỉ có Sen, Trúc, Mai. |
| 2 | `Trong ex05/app, sửa màn Phòng họp; xem docs/request.md và docs/design/phong-hop-v2.png để hiểu lỗi và kiểu trình bày. Phạm vi chỉ gồm danh sách phòng và nút Đặt phòng này dẫn tới form có sẵn đúng phòng đã bấm. Tên, sức chứa và ID phòng phải lấy từ GET /api/rooms; mockup chỉ là tham khảo hình thức, không là nguồn tính năng hay dữ liệu. Khi mockup mâu thuẫn với API hoặc quy tắc nghiệp vụ, API và quy tắc nghiệp vụ thắng. Hãy liệt kê rõ phần mockup không dựng, chạy web, bấm đặt lần lượt từng phòng thật, kiểm tra phòng chọn sẵn và báo kết quả build.` | Thay danh sách cứng bằng API, bỏ người dùng/ảnh/số lịch giả; build đạt. | [Ảnh danh sách sau sửa](evidence/after-rooms.png), [form Sen](evidence/after-book-room-1.png), [Trúc](evidence/after-book-room-2.png), [Mai](evidence/after-book-room-3.png). Đã bấm đặt từng phòng; [kết quả Sen](evidence/after-submit-room-1.png), [Trúc](evidence/after-submit-room-2.png), [Mai](evidence/after-submit-room-3.png) đều hiện `Đã đặt phòng`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Lời giao đầu mơ hồ khiến agent coi 6 tên phòng và các chi tiết trang trí trong mockup là dữ liệu thật. Mã phòng 4 của Phòng Điều Hành không có trong API.
- Phát hiện bằng cách nào: Đối chiếu file nguồn cũ, ảnh mockup và `GET /api/rooms`, rồi thử nút đặt trên từng phòng thật.
- Đã xử lý và kiểm lại ra sao: Màn mới render trực tiếp 3 phòng từ API, nút chuyển tới form chọn đúng ID 1, 2, 3. Gửi form ở từng phòng đều được API xác nhận; ảnh trong `evidence/` ghi lại trạng thái trước khi gửi.
