# Nhật ký chỗ hỏng: app Todo làm bằng chế độ lập kế hoạch (Plan mode)

Mức AI: AI-2 (lập kế hoạch đối chiếu HOP_DONG.md trước khi sửa mã, duyệt từng thay đổi, ghi nhật ký).

- Họ tên: Sinh viên ADV-K24 (cập nhật họ tên của bạn trước khi nộp)
- Lớp: ADV-K24
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Lập kế hoạch (Plan mode) -> Hỏi trước (Manual)
- Ngày làm: 2026-12-07

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi viết mã: dùng `trim()` chặn tên chỉ có khoảng trắng, lưu `todos.json` theo `__dirname`, và lưu `{ nextId, tasks }` ngay từ đầu để số việc không bao giờ bị dùng lại | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: đúng toàn bộ `HOP_DONG.md`, không cần sửa sau khi chạy test |
| 1 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi viết mã: dùng lại `parseId` và `parseTitle` (từ chối số sai, thiếu tên, tên chỉ có khoảng trắng) và chỉ sửa trường `title` nên giữ nguyên trạng thái `[x]` | `git diff --stat`: `todo.js (+10/-1)`; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: qua hết 12/12 test ngay sau lần thực thi đầu tiên |
| 2 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi viết mã: kiểm tra ngày thật qua `Date.UTC` (chặn `2026-02-30`, `2026-13-01`, `10/12/2026`, `--due` thiếu ngày) và lưu/in thẳng chuỗi `YYYY-MM-DD` nên không lệch múi giờ | `git diff --stat`: `todo.js (+25/-5)`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: qua hết 19/19 test ở cả 3 múi giờ ngay sau lần thực thi đầu tiên |
| 3 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi viết mã: dùng `parseId`, kiểm tra `idx === -1` trước khi `splice`, và giữ nguyên `nextId` (đã thiết kế từ Lần 0) nên xóa việc cuối không bị dùng lại số | `git diff --stat`: `todo.js (+9/-1)`; `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ: qua hết 25/25 test ngay sau lần thực thi đầu tiên, không phải đổi lại cấu trúc `todos.json` |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 2 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 19 / 19 | 19 / 19 | 2 | 0 |
| 3 | 1 (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
