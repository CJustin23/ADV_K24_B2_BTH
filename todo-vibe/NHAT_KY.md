# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng agent theo đúng quy trình bài lab, ghi nhật ký).

- Họ tên: Sinh viên ADV-K24 (cập nhật họ tên của bạn trước khi nộp)
- Lớp: ADV-K24
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 2026-12-07

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Thêm được việc có tên chỉ chứa khoảng trắng (`"   "`) vì chỉ kiểm tra `!title` mà chưa `.trim()` | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 7`, `# fail 1` (`not ok 7 - 0.7`: `node todo.js add "   "` mã thoát 0, in ra `Đã thêm #2:`) | Sửa: thêm `.trim()` cho `title` khi `add`, chạy lại `node ../starter/kiem_thu/chay.js 0` đạt `# pass 8`, `# fail 0` |
| 1 | Không thấy chỗ hỏng: chỉ đổi 1 tệp `todo.js`, đổi được tên việc chưa xong và đã xong (giữ `[x]`), từ chối tên rỗng/khoảng trắng và số không tồn tại | `git diff --stat`: `todo.js (+12/-1)`; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: toàn bộ 8 test cũ và 4 test mới đều qua, không đổi gì ngoài phạm vi `rename` |
| 2 | Hạn bị lệch ngày khi chạy ở múi giờ âm (New York) vì dùng `new Date(t.due)` và `getFullYear()/getMonth()/getDate()` theo giờ địa phương | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 17`, `# fail 2` (`not ok 15 - 2.3`: `TZ=America/New_York` in `#1 [ ] In tài liệu (hạn 2026-12-09)` thay vì `2026-12-10`) | Sửa: in trực tiếp chuỗi ngày `YYYY-MM-DD` đã kiểm tra hợp lệ, không qua `new Date` giờ địa phương; chạy lại `node ../starter/kiem_thu/chay.js 2` đạt `ok 15 - 2.3` |
| 2 | Chấp nhận ngày không có thật (`2026-02-30`) và tự cuộn sang `2026-03-02` vì chỉ kiểm tra `!Number.isNaN(new Date(rawDue).getTime())` | `node todo.js add "Thử ngày sai" --due 2026-02-30` mã thoát 0, `node todo.js list` in `(hạn 2026-03-02)`; `node ../starter/kiem_thu/chay.js 2`: `not ok 16 - 2.4` | Sửa: viết `isValidDate` kiểm tra `Date.UTC` khớp ngược lại năm-tháng-ngày; chạy lại `node ../starter/kiem_thu/chay.js 2` đạt `# pass 19`, `# fail 0` |
| 3 | Xóa việc cuối (#3) rồi `add` việc mới bị dùng lại số `#3` thay vì `#4` vì `todos.json` chỉ lưu mảng việc và tính số mới bằng `Math.max(...ids) + 1` | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 24`, `# fail 1` (`not ok 24 - 3.5`: `node todo.js add "Gọi điện cho khách"` in `Đã thêm #3: Gọi điện cho khách` thay vì `#4`) | Sửa: đổi cấu trúc `todos.json` sang `{ nextId, tasks }` (tương thích ngược với mảng cũ) và tăng `nextId` mỗi lần `add`; chạy lại `node ../starter/kiem_thu/chay.js 3` đạt `# pass 25`, `# fail 0` |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 7 / 8 | 8 / 8 | 2 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 17 / 19 | 19 / 19 | 2 | 0 |
| 3 | 1 (`todo.js`) | 24 / 25 | 25 / 25 | 2 | 0 |
