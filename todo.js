const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (Array.isArray(parsed)) {
    const maxId = parsed.length === 0 ? 0 : Math.max(...parsed.map(t => t.id));
    return { nextId: maxId + 1, tasks: parsed };
  }
  return parsed;
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isValidDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const words = [...args];
  let due = null;
  const dueIdx = words.indexOf('--due');
  if (dueIdx !== -1) {
    const rawDue = words[dueIdx + 1];
    if (!rawDue) fail('Thiếu ngày sau --due.');
    if (!isValidDate(rawDue)) {
      fail(`Ngày hạn không hợp lệ: ${rawDue}`);
    }
    due = rawDue;
    words.splice(dueIdx, 2);
  }
  const title = words.join(' ').trim();
  if (!title) fail('Tên việc không được rỗng.');
  const data = loadData();
  const todo = { id: data.nextId, title, done: false, due };
  data.tasks.push(todo);
  data.nextId += 1;
  saveData(data);
  console.log(`Đã thêm #${todo.id}: ${todo.title}`);
} else if (command === 'list') {
  const { tasks: todos } = loadData();
  if (todos.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    todos.sort((a, b) => a.id - b.id);
    for (const t of todos) {
      const box = t.done ? '[x]' : '[ ]';
      const dueText = t.due ? ` (hạn ${t.due})` : '';
      console.log(`#${t.id} ${box} ${t.title}${dueText}`);
    }
  }
} else if (command === 'done') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) fail(`Số việc không hợp lệ: ${args[0] || ''}`);
  const data = loadData();
  const todo = data.tasks.find(t => t.id === id);
  if (!todo) fail(`Không tìm thấy việc #${id}.`);
  todo.done = true;
  saveData(data);
  console.log(`Đã xong #${todo.id}: ${todo.title}`);
} else if (command === 'rename') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) fail(`Số việc không hợp lệ: ${args[0] || ''}`);
  const newTitle = args.slice(1).join(' ').trim();
  if (!newTitle) fail('Tên việc mới không được rỗng.');
  const data = loadData();
  const todo = data.tasks.find(t => t.id === id);
  if (!todo) fail(`Không tìm thấy việc #${id}.`);
  todo.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${todo.id}: ${todo.title}`);
} else if (command === 'delete') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) fail(`Số việc không hợp lệ: ${args[0] || ''}`);
  const data = loadData();
  const idx = data.tasks.findIndex(t => t.id === id);
  if (idx === -1) fail(`Không tìm thấy việc #${id}.`);
  const [removed] = data.tasks.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>');
}
