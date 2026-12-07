const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = args.join(' ').trim();
  if (!title) fail('Tên việc không được rỗng.');
  const todos = loadTodos();
  const nextId = todos.length === 0 ? 1 : Math.max(...todos.map(t => t.id)) + 1;
  const todo = { id: nextId, title, done: false };
  todos.push(todo);
  saveTodos(todos);
  console.log(`Đã thêm #${todo.id}: ${todo.title}`);
} else if (command === 'list') {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    todos.sort((a, b) => a.id - b.id);
    for (const t of todos) {
      const box = t.done ? '[x]' : '[ ]';
      console.log(`#${t.id} ${box} ${t.title}`);
    }
  }
} else if (command === 'done') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) fail(`Số việc không hợp lệ: ${args[0] || ''}`);
  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  if (!todo) fail(`Không tìm thấy việc #${id}.`);
  todo.done = true;
  saveTodos(todos);
  console.log(`Đã xong #${todo.id}: ${todo.title}`);
} else if (command === 'rename') {
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) fail(`Số việc không hợp lệ: ${args[0] || ''}`);
  const newTitle = args.slice(1).join(' ').trim();
  if (!newTitle) fail('Tên việc mới không được rỗng.');
  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  if (!todo) fail(`Không tìm thấy việc #${id}.`);
  todo.title = newTitle;
  saveTodos(todos);
  console.log(`Đã đổi tên #${todo.id}: ${todo.title}`);
} else {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | rename <số> "<tên mới>"');
}
