const STUDENT = { name: 'Tống Xuân Quân', id: '241A290044' };
// 3 level: tốc độ đổi vị trí mục tiêu (ms), kích thước, điểm tối đa của level
const LEVELS = [
  { label: 'Chậm',       move: 1500, size: 58, max: 15 },
  { label: 'Trung bình', move: 1000, size: 46, max: 20 },
  { label: 'Nhanh',      move: 650,  size: 38, max: 30 }
];
const need = l => Math.floor(LEVELS[l].max * 2 / 3) + 1;   // "hơn 2/3" điểm max của level
const KEY = 'bai26_top5';

const $ = id => document.getElementById(id);
const arena = $('arena'), target = $('target'), result = $('result'), toast = $('toast');
const timeSel = $('timeSel'), startBtn = $('startBtn'), nameInput = $('nameInput'), playerBox = $('player');

let score = 0, levelScore = 0, level = 0, timeLeft = 30, total = 30, running = false, countTimer = null, moveTimer = null, toastTimer = null;
nameInput.value = localStorage.getItem('bai26_name') || STUDENT.name;

function size() { return LEVELS[level].size; }
function moveTarget() {
  target.style.left = Math.floor(Math.random() * (arena.clientWidth - size() + 1)) + 'px';
  target.style.top = Math.floor(Math.random() * (arena.clientHeight - size() + 1)) + 'px';
}
function restartMoveTimer() { clearInterval(moveTimer); moveTimer = setInterval(moveTarget, LEVELS[level].move); }

function applyLevel() {
  target.style.width = target.style.height = size() + 'px';
  $('level').textContent = 'Level ' + (level + 1) + ' · ' + LEVELS[level].label;
  updateProgress();
}
function updateProgress() {
  const last = level === LEVELS.length - 1;
  $('progText').textContent = last ? 'Level cao nhất · ' + levelScore + ' điểm' : 'Lên Level ' + (level + 2) + ': ' + levelScore + '/' + need(level);
  $('progBar').style.width = (last ? 100 : Math.min(100, levelScore / need(level) * 100)) + '%';
}
function showToast(msg) {
  toast.textContent = msg; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 1200);
}

function startGame() {
  score = 0; levelScore = 0; level = 0;
  total = timeLeft = Number(timeSel.value);
  running = true;
  localStorage.setItem('bai26_name', nameInput.value.trim());
  $('score').textContent = 0; $('time').textContent = timeLeft; $('time').classList.remove('low');
  result.style.display = 'none';
  startBtn.disabled = true; timeSel.disabled = true; nameInput.disabled = true;
  applyLevel();
  target.style.display = 'block';
  moveTarget(); restartMoveTimer();
  countTimer = setInterval(() => {
    timeLeft--; $('time').textContent = timeLeft;
    if (timeLeft <= 5) $('time').classList.add('low');
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  running = false;
  clearInterval(countTimer); clearInterval(moveTimer);
  target.style.display = 'none';
  const rank = saveScore();
  result.innerHTML = '<div><h2>⏰ Hết giờ!</h2><div>Tổng điểm của bạn</div><div class="big">' + score + '</div><p>Đạt Level ' + (level + 1) + '</p>' +
    (rank ? '<p>🏅 Bạn đứng hạng ' + rank + ' trong Top 5!</p>' : '') + '</div>';
  result.style.display = 'grid';
  startBtn.disabled = false; timeSel.disabled = false; nameInput.disabled = false;
  startBtn.textContent = 'Chơi lại';
}

target.addEventListener('click', () => {
  if (!running) return;
  score++; levelScore++;
  $('score').textContent = score;
  if (level < LEVELS.length - 1 && levelScore >= need(level)) {
    level++; levelScore = 0;
    applyLevel();
    showToast('⬆ Lên Level ' + (level + 1) + '!');
  } else updateProgress();
  moveTarget(); restartMoveTimer();
});

/* ---------- Top 5 người chơi tốt nhất (localStorage) ---------- */
const getTop = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
let lastEntry = null;
function saveScore() {
  lastEntry = null;
  if (score <= 0) { renderTop(); return 0; }
  const entry = { name: nameInput.value.trim() || 'Ẩn danh', score, level: level + 1, time: total, date: new Date().toLocaleString('vi-VN'), id: Date.now() };
  const list = getTop(); list.push(entry);
  list.sort((a, b) => b.score - a.score || a.id - b.id);
  const top = list.slice(0, 5);
  localStorage.setItem(KEY, JSON.stringify(top));
  lastEntry = entry.id; renderTop();
  const pos = top.findIndex(x => x.id === entry.id);
  return pos >= 0 ? pos + 1 : 0;
}
function renderTop() {
  const top = getTop();
  $('lbBody').innerHTML = top.length ? top.map((r, i) =>
    '<tr class="' + (r.id === lastEntry ? 'me' : '') + '"><td>' + (i + 1) + '</td><td>' + String(r.name).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])) +
    '</td><td>' + r.score + '</td><td>Level ' + r.level + '</td><td>' + r.date + '</td></tr>').join('')
    : '<tr><td colspan="5" class="empty">Chưa có người chơi nào.</td></tr>';
}
$('clearBtn').addEventListener('click', () => { if (confirm('Xóa bảng xếp hạng?')) { localStorage.removeItem(KEY); lastEntry = null; renderTop(); } });

/* ---------- Các nút phụ ---------- */
$('colorBtn').addEventListener('click', () => { arena.style.background = 'hsl(' + Math.floor(Math.random() * 360) + ', 75%, 85%)'; });
$('playerBtn').addEventListener('click', () => {
  playerBox.innerHTML = '👤 Người chơi: <b>' + STUDENT.name + '</b> – Mã sinh viên: <b>' + STUDENT.id + '</b>';
  playerBox.classList.toggle('show');
});
timeSel.addEventListener('change', () => { if (!running) $('time').textContent = timeSel.value; });
startBtn.addEventListener('click', startGame);
$('time').textContent = timeSel.value;
applyLevel(); renderTop();