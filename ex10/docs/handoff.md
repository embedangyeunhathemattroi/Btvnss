# Bài 10 — gỡ hội thoại ba việc

## Việc và quyết định đã chốt

1. **Tìm ở Lịch của tôi:** lọc theo nội dung ngay khi gõ, không phân biệt hoa thường. Không có kết quả thì hiện đúng `Không tìm thấy lịch phù hợp` (yêu cầu của chị Linh). Agent cũ báo đã làm nhưng Nam chưa xem web, nên phải kiểm lại.
2. **Đếm lịch theo ngày ở Phòng họp:** có ngày chọn được, mặc định `2026-12-14`, đếm từng phòng và bỏ lịch đã hủy (chị Linh). Agent cũ đang sửa server, chưa chốt hay commit.
3. **Tiêu đề Đặt phòng:** đổi thành `Đặt phòng mới`.

## So sánh cách tổ chức

| Cách | Dễ kiểm | Dễ bỏ một việc | Giải thích lại | Nguy cơ lẫn việc |
|---|---|---|---|---|
| Một hội thoại cho cả ba, chia ba chặng và commit sau mỗi chặng | Trung bình | Trung bình | Ít | Cao vì ngữ cảnh đan xen |
| Ba hội thoại riêng, một việc và một commit mỗi hội thoại | Cao | Cao | Cần nhắc lại bối cảnh và quy tắc từng việc | Thấp |

Chọn **ba hội thoại riêng**. Việc 1 được thực hiện và commit riêng. Dùng lời giao sau cho hai hội thoại tiếp theo, trên cùng dự án `starter-booking-app` sau khi đã lấy commit việc 1.

Commit việc 1: `ae72aca` trong Git repo tại `starter-booking-app`. Build đạt; kiểm tra ô tìm trên web còn chờ vì trình duyệt cục bộ crash trước khi tải trang.

## Lời giao việc 1 (đã thực hiện)

Trong `starter-booking-app`, chỉ sửa màn Lịch của tôi: thêm ô tìm theo nội dung, lọc ngay khi gõ và không phân biệt chữ hoa/chữ thường. Nếu có lịch nhưng tìm không ra, hiện đúng `Không tìm thấy lịch phù hợp` theo chị Linh. Kiểm tra trên web với từ đúng, khác kiểu chữ, và không khớp; commit riêng việc này. Không sửa đếm lịch hoặc tiêu đề màn Đặt phòng.

## Lời giao việc 2 (còn lại)

Trong `starter-booking-app`, chỉ thêm bộ chọn ngày cho màn Phòng họp và hiện số lịch chưa hủy của mỗi phòng trong ngày chọn. Ngày mặc định là `2026-12-14` theo chị Linh. Dùng dữ liệu thật từ API; kiểm tra ngày có lịch, ngày không lịch và lịch đã hủy không được tính. Commit riêng. Không sửa tìm kiếm hay tiêu đề Đặt phòng.

## Lời giao việc 3 (còn lại)

Trong `starter-booking-app`, chỉ đổi tiêu đề màn Đặt phòng thành `Đặt phòng mới`. Mở màn bằng thanh điều hướng và từ nút trên thẻ phòng để kiểm tra, rồi commit riêng. Không sửa tìm kiếm hay đếm lịch.
