const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" | list | done <số> | rename <số> "<tên mới>"';

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadStore() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2) + '\n', 'utf8');
}

function parseTitle(parts) {
  const title = parts.join(' ').trim();
  if (!title) fail('Tên việc không được rỗng.');
  return title;
}

function parseId(raw) {
  if (!/^[1-9]\d*$/.test(raw || '')) fail(`Số việc không hợp lệ: "${raw || ''}".`);
  return Number(raw);
}

function formatTask(task) {
  const box = task.done ? '[x]' : '[ ]';
  return `#${task.id} ${box} ${task.title}`;
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = parseTitle(args);
  const store = loadStore();
  const task = { id: store.nextId, title, done: false };
  store.tasks.push(task);
  store.nextId += 1;
  saveStore(store);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
} else if (command === 'list') {
  const store = loadStore();
  if (store.tasks.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...store.tasks].sort((a, b) => a.id - b.id);
    console.log(sorted.map(formatTask).join('\n'));
  }
} else if (command === 'done') {
  const id = parseId(args[0]);
  const store = loadStore();
  const task = store.tasks.find(t => t.id === id);
  if (!task) fail(`Không tìm thấy việc #${id}.`);
  task.done = true;
  saveStore(store);
  console.log(`Đã xong #${task.id}: ${task.title}`);
} else if (command === 'rename') {
  const id = parseId(args[0]);
  const newTitle = parseTitle(args.slice(1));
  const store = loadStore();
  const task = store.tasks.find(t => t.id === id);
  if (!task) fail(`Không tìm thấy việc #${id}.`);
  task.title = newTitle;
  saveStore(store);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
} else {
  fail(USAGE);
}
