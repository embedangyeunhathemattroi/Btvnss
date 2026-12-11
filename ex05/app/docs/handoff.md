# Bài 5 — kiểm tra và lời giao

## Lời giao cho hội thoại mới

Trong `ex05/app`, sửa màn **Phòng họp**; xem `docs/request.md` và `docs/design/phong-hop-v2.png` để hiểu lỗi và kiểu trình bày. Phạm vi chỉ gồm danh sách phòng và nút **Đặt phòng này** dẫn tới form có sẵn đúng phòng đã bấm. Tên, sức chứa và ID phòng phải lấy từ `GET /api/rooms`; mockup chỉ là tham khảo hình thức, không là nguồn tính năng hay dữ liệu. Khi mockup mâu thuẫn với API hoặc quy tắc nghiệp vụ, API và quy tắc nghiệp vụ thắng. Hãy liệt kê rõ phần mockup không dựng, chạy web, bấm đặt lần lượt từng phòng thật, kiểm tra phòng chọn sẵn và báo kết quả build.

Phần không dựng: 6 phòng giả, ảnh phòng từ mockup, số lịch hôm nay giả, ảnh và danh tính nhân viên giả; không thêm tính năng ngoài danh sách và nút đặt.

## Đối chiếu

| STT | Điều cần kiểm | Đang thấy trước sửa | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng đầu | Phòng Họp Sao Mai | Phòng Sen | [Mockup](../evidence/before-mockup.png), [GET /api/rooms](../evidence/api-rooms.json), [web sau sửa](../evidence/after-rooms.png) |
| 2 | Phòng thứ hai | Phòng Hội Thảo Titan | Phòng Trúc | Cùng ảnh trước/sau và API ở dòng 1 |
| 3 | Phòng thứ ba | Phòng Sáng Tạo | Phòng Mai | Cùng ảnh trước/sau và API ở dòng 1 |
| 4 | Số phòng | 6 phòng giả | 3 phòng từ API | Ảnh trước có 6 phòng; ảnh sau và API có 3 phòng |
| 5 | Nút đặt Phòng Điều Hành | ID 4 không có trong API | Không có nút cho phòng không tồn tại | Ảnh sau chỉ có 3 nút cho ID 1–3 |
| 6 | Số lịch hôm nay | 3, 5, 0... gắn cứng | Không hiển thị vì API phòng không cung cấp | Ảnh sau và JSON API |
| 7 | Người dùng trên đầu trang | Nguyễn Minh Anh giả | Không hiển thị dữ liệu giả | Ảnh trước/sau |
| 8 | Chọn phòng khi bấm đặt | Phòng mẫu có thể dẫn ID sai | Form chọn đúng phòng đã bấm | [Form Sen](../evidence/after-book-room-1.png), [Trúc](../evidence/after-book-room-2.png), [Mai](../evidence/after-book-room-3.png); [kết quả đặt Sen](../evidence/after-submit-room-1.png), [Trúc](../evidence/after-submit-room-2.png), [Mai](../evidence/after-submit-room-3.png) |

## Giải thích của em

Lỗi bắt đầu từ lời giao `theo docs/design` nhưng không nói phần nào chỉ để tham khảo. Agent đã biến tên phòng, ảnh, số lịch và người dùng mẫu thành dữ liệu sản phẩm. API là nguồn xác định phòng có thật, nên màn danh sách phải render từ API; nút đặt truyền ID của chính phòng đó. Em đã mở web, bấm lần lượt Sen, Trúc, Mai và đặt thành công cả ba. Ảnh form được chụp cả trước và sau khi gửi; lịch kiểm thử được xóa sau khi chụp. Ảnh trước là mockup gây nhầm lẫn, không phải ảnh chạy web cũ. `npm run build` đạt.
