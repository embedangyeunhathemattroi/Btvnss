# Bài 5 — kiểm tra và lời giao

## Lời giao cho hội thoại mới

Trong `ex05/app`, sửa màn **Phòng họp**; xem `docs/request.md` và `docs/design/phong-hop-v2.png` để hiểu lỗi và kiểu trình bày. Phạm vi chỉ gồm danh sách phòng và nút **Đặt phòng này** dẫn tới form có sẵn đúng phòng đã bấm. Tên, sức chứa và ID phòng phải lấy từ `GET /api/rooms`; mockup chỉ là tham khảo hình thức, không là nguồn tính năng hay dữ liệu. Khi mockup mâu thuẫn với API hoặc quy tắc nghiệp vụ, API và quy tắc nghiệp vụ thắng. Hãy liệt kê rõ phần mockup không dựng, chạy web, bấm đặt lần lượt từng phòng thật, kiểm tra phòng chọn sẵn và báo kết quả build.

Phần không dựng: 6 phòng giả, ảnh phòng từ mockup, số lịch hôm nay giả, ảnh và danh tính nhân viên giả; không thêm tính năng ngoài danh sách và nút đặt.

## Đối chiếu

| STT | Điều cần kiểm | Đang thấy trước sửa | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng đầu | Phòng Họp Sao Mai | Phòng Sen | `src/Rooms.jsx` cũ và `GET /api/rooms` |
| 2 | Phòng thứ hai | Phòng Hội Thảo Titan | Phòng Trúc | `src/Rooms.jsx` cũ và `GET /api/rooms` |
| 3 | Phòng thứ ba | Phòng Sáng Tạo | Phòng Mai | `src/Rooms.jsx` cũ và `GET /api/rooms` |
| 4 | Số phòng | 6 phòng giả | 3 phòng từ API | `server/db.js`, `GET /api/rooms` |
| 5 | Nút đặt phòng thứ tư | ID 4 của Phòng Điều Hành, không có trong API | Không có nút cho phòng không tồn tại | `src/Rooms.jsx` cũ, API chỉ có ID 1–3 |
| 6 | Số lịch hôm nay | 3, 5, 0... gắn cứng | Không hiển thị vì API phòng không cung cấp | `src/Rooms.jsx` cũ, dữ liệu API |
| 7 | Người dùng trên đầu trang | Nguyễn Minh Anh giả | Không hiển thị dữ liệu giả | `src/main.jsx` cũ |

Ảnh mockup gốc: [phong-hop-v2.png](design/phong-hop-v2.png). Đã chạy API: `GET /api/rooms` trả ID 1–3 tương ứng Sen, Trúc, Mai; `npm run build` đạt. Chrome và Edge cục bộ đều crash tiến trình đồ họa, nên chưa bấm được từng nút, chưa có ảnh web sau sửa. Cần mở web ở môi trường có trình duyệt hoạt động để hoàn tất phần kiểm thử giao diện.
