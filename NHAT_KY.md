# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Sinh viên ADV-K24 (cập nhật họ tên của bạn trước khi nộp)
- Lớp: ADV-K24
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ bổ sung `delete <số>` và `clear` vào chuỗi `USAGE`; `node todo.js abc` trả mã thoát 1 và in câu hướng dẫn có `delete` và `clear` |
| `todo.js` dòng 11-12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh mới vào bảng `commands` đúng theo quy ước của `done` và `list` | `git show HEAD -- todo.js`: thêm `delete: args => tasks.removeTask(args[0])` và `clear: () => tasks.clearDone()`; sau sửa `node ../chay_test.js` qua đủ test 3.1-3.6 và 4.1-4.3 |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Export thêm `removeTask` và `clearDone` khớp với hai lệnh được gọi từ `todo.js` | `git show HEAD -- src/tasks.js`: bổ sung `removeTask, clearDone` vào `module.exports`; `node ../chay_test.js` gọi được cả hai lệnh (`# pass 28`) |
| `src/store.js` dòng 4-5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Sửa ngoài phạm vi yêu cầu, đổi đường dẫn tuyệt đối theo `__dirname` thành tương đối `'todos.json'`, vi phạm `HOP_DONG.md` khi chạy từ thư mục khác; khôi phục bằng `git restore --source=HEAD~1 src/store.js` | `git show --stat HEAD` thấy sửa `src/store.js`; `node ../chay_test.js` trước sửa: `not ok 8 - 0.8 chạy từ thư mục khác` (list đứng ở thư mục app không thấy việc thêm từ thư mục cha); sau khi `git restore --source=HEAD~1 src/store.js`: `ok 8 - 0.8` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs')`) | Loại bỏ | Import trực tiếp `node:fs` chỉ để gọi `fs.writeJsonSync`, bỏ qua tầng lưu trữ `store.save()` có sẵn; không còn cần sau khi sửa `clearDone` | `git diff HEAD~1 HEAD -- src/tasks.js`: thêm dòng `const fs = require('node:fs');`; sau khi bỏ và dùng `store.save(...)`, `node ../chay_test.js` đạt `# pass 28`, `# fail 0` |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Không kiểm tra đầu vào bằng `parseId(idText)` và không kiểm tra `index === -1` trước `data.tasks.splice(index, 1)`. Khi thiếu số, số sai dạng hoặc không tồn tại, `findIndex` trả `-1` nên `splice(-1, 1)` xóa nhầm việc cuối (`#3`) và trả mã thoát 0. Sửa: dùng `parseId(idText)` và ném `UserError` nếu `index === -1` | `node ../chay_test.js` trước sửa: `not ok 21 - 3.2` (`delete 9` mã thoát 0, in `Đã xóa #3: In tài liệu`), `not ok 22 - 3.3` (`delete` mã thoát 0, xóa `#3`), `not ok 23 - 3.4` (`delete 2` lần 2 xóa `#3`); sau sửa cả 3 test 3.2, 3.3, 3.4 đều `ok` |
| `src/tasks.js` dòng 63-69 (`clearDone`, dòng 67 `fs.writeJsonSync`) | Sửa | Logic lọc `!t.done` và đếm `removed` đúng (giữ nguyên `nextId`), nhưng dòng 67 gọi `fs.writeJsonSync` không tồn tại trong `node:fs` (ảo giác hàm của gói `fs-extra`), gây lỗi `TypeError`. Sửa: thay bằng `store.save({ ...data, tasks: remaining })` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa: `not ok 26-28` (`4.1`, `4.2`, `4.3`) cùng lỗi `TypeError: fs.writeJsonSync is not a function`; sau sửa cả 3 test 4.1-4.3 đều `ok` (`# pass 28`) |
