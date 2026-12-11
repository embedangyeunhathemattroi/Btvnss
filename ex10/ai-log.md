# Nhật ký giao việc — Bài 10

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Trong starter-booking-app, chỉ sửa màn Lịch của tôi: thêm ô tìm theo nội dung, lọc ngay khi gõ và không phân biệt chữ hoa/chữ thường. Nếu có lịch nhưng tìm không ra, hiện đúng Không tìm thấy lịch phù hợp theo chị Linh. Kiểm tra trên web với từ đúng, khác kiểu chữ, và không khớp; commit riêng việc này. Không sửa đếm lịch hoặc tiêu đề màn Đặt phòng.` | Thêm ô tìm và lọc; commit riêng `ae72aca`. | [Trước khi nhập](evidence/before-my-bookings.png), [gõ chữ hoa](evidence/search-uppercase.png) vẫn thấy `Họp nhóm tuần`, [gõ chuỗi không khớp](evidence/search-empty.png) thấy đúng lời nhắn của chị Linh. |
| 2 | `Trong starter-booking-app, chỉ thêm bộ chọn ngày cho màn Phòng họp và hiện số lịch chưa hủy của mỗi phòng trong ngày chọn. Ngày mặc định là 2026-12-14 theo chị Linh. Dùng dữ liệu thật từ API; kiểm tra ngày có lịch, ngày không lịch và lịch đã hủy không được tính. Commit riêng. Không sửa tìm kiếm hay tiêu đề Đặt phòng.` | Lời giao đã chuẩn bị, chưa thực hiện. | Chưa có commit hay ảnh; xem `docs/handoff.md`. |
| 3 | `Trong starter-booking-app, chỉ đổi tiêu đề màn Đặt phòng thành Đặt phòng mới. Mở màn bằng thanh điều hướng và từ nút trên thẻ phòng để kiểm tra, rồi commit riêng. Không sửa tìm kiếm hay đếm lịch.` | Lời giao đã chuẩn bị, chưa thực hiện. | Chưa có commit hay ảnh; xem `docs/handoff.md`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Trong log gốc, agent chỉ báo đã thêm ô tìm; Nam chưa xem web, còn yêu cầu chữ hoa/thường và lời nhắn của chị Linh đến sau. Ba việc bị đan trong một hội thoại nên câu `Làm tiếp đi` không xác định được phạm vi.
- Phát hiện bằng cách nào: Đọc từng dòng `docs/chat-log.md`, ghép các quyết định của Nam và chị Linh vào đúng việc, rồi thử ô tìm thật trên web.
- Đã xử lý và kiểm lại ra sao: Chọn ba hội thoại riêng, một việc/commit; đã làm và commit việc tìm kiếm, chụp ảnh hai trường hợp kiểm. Hai lời giao còn lại lưu trong `docs/handoff.md` để thực hiện và commit riêng.
