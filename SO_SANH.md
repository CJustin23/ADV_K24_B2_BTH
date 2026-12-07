# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

Số liệu tổng hợp từ `NHAT_KY.md` của hai repo và lệnh `node kiem_tra.mjs so-sanh todo-vibe todo-plan`.

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 4 (Lần 0: 1, Lần 1: 0, Lần 2: 2, Lần 3: 1) | 0 (Lần 0: 0, Lần 1: 0, Lần 2: 0, Lần 3: 0) |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (2 + 2 + 2 + 2) | 8 (2 + 2 + 2 + 2) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 7/8; Lần 1: 12/12; Lần 2: 17/19; Lần 3: 24/25 | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 7 (2 + 1 + 2 + 2) | 6 (2 + 1 + 2 + 1) |

## Kết luận

Ở lần thử này, chế độ lập kế hoạch (`todo-plan`) giảm số chỗ hỏng từ 4 xuống 0 so với vibe coding (`todo-vibe`), đồng thời đạt đủ 8/8, 12/12, 19/19, 25/25 test ngay sau lần thực thi đầu ở cả 4 chặng thay vì 7/8, 12/12, 17/19, 24/25 như ở `todo-vibe`. Tổng số lượt gửi cho agent ở `todo-plan` là 6 lượt (thấp hơn mức 7 lượt của `todo-vibe`), vì các lượt bổ sung được dùng ngay tại điểm dừng kế hoạch ở Lần 0 và Lần 2 để chặn sớm các lỗi biên (tên chỉ có khoảng trắng, ngày không có thật, lệch múi giờ, và không dùng lại số đã xóa). Cả hai nhánh đều ghi nhận 0 lần quay lui và cùng có 8 lượt tệp đổi cộng dồn qua bốn lần (`todo.js` và `NHAT_KY.md`), cho thấy quy trình commit trước khi giao việc và đọc diff giúp kiểm soát phạm vi thay đổi chặt chẽ. Tuy vậy, kết quả sinh mã của agent không cố định giữa hai lần chạy khác nhau, nên một cặp so sánh duy nhất (4 chỗ hỏng ở `todo-vibe` so với 0 chỗ hỏng ở `todo-plan`) chưa đủ cơ sở để rút ra kết luận chung cho mọi lần chạy.
