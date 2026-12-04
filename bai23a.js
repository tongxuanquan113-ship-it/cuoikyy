const STUDENT = { name: 'Tống Xuân Quân', id: '241A290044' };
const MOVE_MS = 1000, SIZE = 44;

const arena = document.getElementById('arena');
const target = document.getElementById('target');
const result = document.getElementById('result');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const timeSel = document.getElementById('timeSel');
const startBtn = document.getElementById('startBtn');
const playerBox = document.getElementById('player');

let score = 0, timeLeft = Number(timeSel.value), running = false, countTimer = null, moveTimer = null;

function moveTarget() {
  target.style.left = Math.floor(Math.random() * (arena.clientWidth - SIZE + 1)) + 'px';
  target.style.top = Math.floor(Math.random() * (arena.clientHeight - SIZE + 1)) + 'px';
}
function restartMoveTimer() { clearInterval(moveTimer); moveTimer = setInterval(moveTarget, MOVE_MS); }

function startGame() {
  score = 0; timeLeft = Number(timeSel.value); running = true;   // thời gian do người chơi chọn
  scoreEl.textContent = score; timeEl.textContent = timeLeft; timeEl.classList.remove('low');
  result.style.display = 'none';
  startBtn.disabled = true; timeSel.disabled = true;
  target.style.display = 'block';
  moveTarget(); restartMoveTimer();
  countTimer = setInterval(() => {
    timeLeft--; timeEl.textContent = timeLeft;
    if (timeLeft <= 5) timeEl.classList.add('low');
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  running = false;
  clearInterval(countTimer); clearInterval(moveTimer);
  target.style.display = 'none';
  result.innerHTML = '<div><h2>⏰ Hết giờ!</h2><div>Tổng điểm của bạn</div><div class="big">' + score + '</div></div>';
  result.style.display = 'grid';
  startBtn.disabled = false; timeSel.disabled = false;
  startBtn.textContent = 'Chơi lại';
}

target.addEventListener('click', () => {
  if (!running) return;
  score++; scoreEl.textContent = score;
  moveTarget(); restartMoveTimer();
});

// 1. Đổi màu nền khu vực chơi ngẫu nhiên
document.getElementById('colorBtn').addEventListener('click', () => {
  const h = Math.floor(Math.random() * 360);
  arena.style.background = 'hsl(' + h + ', 75%, 85%)';
});

// 2. Nút Người chơi: hiển thị mã sinh viên
document.getElementById('playerBtn').addEventListener('click', () => {
  playerBox.innerHTML = '👤 Người chơi: <b>' + STUDENT.name + '</b> – Mã sinh viên: <b>' + STUDENT.id + '</b>';
  playerBox.classList.toggle('show');
});

// 3. Thời gian đếm ngược tùy chọn
timeSel.addEventListener('change', () => { if (!running) { timeLeft = Number(timeSel.value); timeEl.textContent = timeLeft; } });
startBtn.addEventListener('click', startGame);
timeEl.textContent = timeLeft;