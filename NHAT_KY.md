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
| 2 | ... | ... | ... |
| 3 | ... | ... | ... |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 7 / 8 | 8 / 8 | 2 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | ... | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... | ... |
