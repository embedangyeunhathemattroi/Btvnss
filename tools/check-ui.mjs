import {spawn} from 'node:child_process';
import {mkdirSync, writeFileSync} from 'node:fs';
import {setTimeout as delay} from 'node:timers/promises';

const mode = process.argv[2];
const root = process.cwd();
if (mode === 'cleanup-b5') {
  const {db} = await import('../ex05/app/server/db.js');
  for (let roomId = 1; roomId <= 3; roomId++) {
    db.prepare("DELETE FROM bookings WHERE room_id = ? AND owner = 'Nam' AND title = ? AND date IN ('2026-12-16', '2026-12-17')").run(roomId, `Kiểm thử bài 5 phòng ${roomId}`);
  }
  console.log('Đã xóa lịch kiểm thử bài 5');
  db.close();
  process.exit(0);
}
let fixtureDb;
if (mode === 'b5') {
  ({db: fixtureDb} = await import('../ex05/app/server/db.js'));
}
if (mode === 'b7') {
  ({db: fixtureDb} = await import('../starter-booking-app/server/db.js'));
}
const port = mode === 'b5' ? 9225 : 9227;
const profile = `${root}/.browser-check-${mode}`;
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless', '--disable-gpu', '--disable-gpu-sandbox', '--disable-software-rasterizer',
  '--disable-features=Vulkan,UseSkiaRenderer,VizDisplayCompositor', '--use-angle=none',
  '--no-sandbox', '--no-first-run', `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`, 'http://localhost:5190/',
], {stdio: 'ignore'});

let ws;
try {
  let target;
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const tabs = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
      target = tabs.find((tab) => tab.type === 'page');
      if (target) break;
    } catch {}
    await delay(250);
  }
  if (!target) throw new Error('Không mở được Chrome CDP');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  const pending = new Map();
  let sequence = 0;
  ws.onmessage = ({data}) => {
    const message = JSON.parse(data);
    if (pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    const timeout = setTimeout(() => { pending.delete(id); reject(new Error(`Timeout: ${method}`)); }, 10000);
    pending.set(id, (message) => { clearTimeout(timeout); resolve(message); });
    ws.send(JSON.stringify({id, method, params}));
  });
  const evaluate = async (expression) => {
    const message = await call('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
    if (message.error || message.result?.exceptionDetails) throw new Error(JSON.stringify(message.error || message.result.exceptionDetails));
    return message.result?.result?.value;
  };
  const shot = async (path) => {
    const message = await call('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true});
    if (!message.result?.data) throw new Error(`Không chụp được ${path}`);
    mkdirSync(path.slice(0, path.lastIndexOf('/')), {recursive: true});
    writeFileSync(path, Buffer.from(message.result.data, 'base64'));
  };
  const waitFor = async (expression) => {
    for (let attempt = 0; attempt < 40; attempt++) {
      if (await evaluate(expression)) return;
      await delay(250);
    }
    throw new Error(`Không thấy: ${expression}`);
  };
  await call('Emulation.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
  await waitFor('document.readyState === "complete"');

  if (mode === 'b5') {
    await waitFor('document.querySelectorAll(".room-card").length === 3');
    console.log('room names', await evaluate('[...document.querySelectorAll(".room-name")].map((x) => x.textContent)'));
    await shot('ex05/app/evidence/after-rooms.png');
    for (let index = 0; index < 3; index++) {
      await evaluate(`document.querySelectorAll('.room-book-btn')[${index}].click()`);
      await waitFor('document.querySelector("form select")?.options.length > 0');
      const selected = await evaluate('document.querySelector("form select").value');
      if (selected !== String(index + 1)) throw new Error(`Sai phòng đã chọn: ${selected}`);
      await shot(`ex05/app/evidence/after-book-room-${index + 1}.png`);
      const title = `Kiểm thử bài 5 phòng ${index + 1}`;
      await evaluate(`(() => { const input = document.querySelector('form input'); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, ${JSON.stringify(title)}); input.dispatchEvent(new Event('input', {bubbles: true})); })()`);
      await evaluate(`(() => { const input = document.querySelector('form input[type=date]'); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, '2026-12-17'); input.dispatchEvent(new Event('input', {bubbles: true})); })()`);
      await evaluate('document.querySelector("form button").click()');
      await waitFor('document.querySelector("form p")?.textContent');
      const result = await evaluate('document.querySelector("form p").textContent');
      console.log('book', selected, result);
      if (result !== 'Đã đặt phòng') throw new Error(`Đặt phòng ${selected}: ${result}`);
      await shot(`ex05/app/evidence/after-submit-room-${index + 1}.png`);
      await evaluate('document.querySelectorAll(".app-nav button")[0].click()');
      await waitFor('document.querySelectorAll(".room-card").length === 3');
    }
  } else if (mode === 'b7') {
    await waitFor('document.querySelectorAll(".room-card").length === 3');
    await shot('starter-booking-app/evidence/before-rooms.png');
    await evaluate('document.querySelectorAll(".app-nav button")[1].click()');
    await waitFor('document.querySelector("form select")?.options.length > 0');
    await shot('starter-booking-app/evidence/before-booking.png');
    await evaluate('document.querySelectorAll(".app-nav button")[2].click()');
    await waitFor('document.querySelector(".my-bookings") !== null');
    await shot('starter-booking-app/evidence/before-my-bookings.png');
    fixtureDb.prepare('INSERT OR IGNORE INTO rooms (id, name, capacity) VALUES (4, ?, ?)').run('Phòng kiểm thử trống', 4);
    const add = fixtureDb.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, cancelled_at) VALUES (1, ?, ?, ?, ?, ?, ?)');
    add.run('Kiểm thử', 'Kiểm thử giờ sớm', '2026-12-14', '08:00', '08:30', null);
    add.run('Kiểm thử', 'Kiểm thử ngày sau', '2026-12-15', '11:00', '11:30', null);
    add.run('Kiểm thử', 'LỊCH ĐÃ HỦY - KHÔNG HIỆN', '2026-12-14', '11:00', '12:00', '2026-12-11T00:00:00Z');
    await evaluate('document.querySelectorAll(".app-nav button")[3].click()');
    await waitFor('document.querySelector(".room-schedule select") !== null');
    for (let index = 0; index < 4; index++) {
      await evaluate(`(() => { const select = document.querySelector('.room-schedule select'); select.value = '${index + 1}'; select.dispatchEvent(new Event('change', {bubbles: true})); })()`);
      await delay(150);
      const info = await evaluate('({room:document.querySelector(".room-schedule select").selectedOptions[0].textContent, titles:[...document.querySelectorAll(".room-schedule .booking-title")].map((x)=>x.textContent), actions:document.querySelectorAll(".room-schedule button").length})');
      console.log('schedule', info);
      if (index === 0 && JSON.stringify(info.titles) !== JSON.stringify(['Kiểm thử giờ sớm', 'Họp nhóm tuần', 'Kiểm thử ngày sau'])) throw new Error('Sai thứ tự hoặc có lịch đã hủy');
      if (index === 3 && (info.titles.length || !await evaluate('document.querySelector(".room-schedule .empty-state")?.textContent.includes("chưa có lịch")'))) throw new Error('Sai trạng thái phòng trống');
      await shot(`starter-booking-app/evidence/after-schedule-room-${index + 1}.png`);
    }
    await evaluate('document.querySelectorAll(".app-nav button")[2].click()');
    await waitFor('document.querySelector(".my-bookings input[type=search]") !== null');
    await evaluate(`(() => { const input = document.querySelector('.my-bookings input[type=search]'); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, 'HỌP NHÓM'); input.dispatchEvent(new Event('input', {bubbles: true})); })()`);
    await delay(150);
    console.log('search uppercase', await evaluate('[...document.querySelectorAll(".my-bookings .booking-title")].map((x)=>x.textContent)'));
    await shot('ex10/evidence/search-uppercase.png');
    await evaluate(`(() => { const input = document.querySelector('.my-bookings input[type=search]'); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, 'không có lịch xyz'); input.dispatchEvent(new Event('input', {bubbles: true})); })()`);
    await waitFor('document.querySelector(".my-bookings .empty-state") !== null');
    console.log('search empty', await evaluate('document.querySelector(".my-bookings .empty-state").textContent'));
    await shot('ex10/evidence/search-empty.png');
  } else {
    throw new Error('Dùng b5 hoặc b7');
  }
} finally {
  ws?.close();
  chrome.kill();
  if (mode === 'b5' && fixtureDb) {
    for (let roomId = 1; roomId <= 3; roomId++) {
      fixtureDb.prepare("DELETE FROM bookings WHERE room_id = ? AND owner = 'Nam' AND title = ? AND date IN ('2026-12-16', '2026-12-17')").run(roomId, `Kiểm thử bài 5 phòng ${roomId}`);
    }
    fixtureDb.close();
  }
  if (mode === 'b7' && fixtureDb) {
    fixtureDb.prepare("DELETE FROM bookings WHERE title IN ('Kiểm thử giờ sớm', 'Kiểm thử ngày sau', 'LỊCH ĐÃ HỦY - KHÔNG HIỆN')").run();
    fixtureDb.prepare('DELETE FROM rooms WHERE id = 4 AND name = ?').run('Phòng kiểm thử trống');
    fixtureDb.close();
  }
}
