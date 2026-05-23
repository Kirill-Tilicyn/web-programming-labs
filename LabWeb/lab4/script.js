const PIECES = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
};

let board = [];
let cursor = { r: 0, c: 0 };
let selected = null;
let turn = 'w';
let score = 0;
let log = [];

function initBoard() {
  board = [
    ['bR','bN','bB','bQ','bK','bB','bN','bR'],
    ['bP','bP','bP','bP','bP','bP','bP','bP'],
    Array(8).fill(null), Array(8).fill(null),
    Array(8).fill(null), Array(8).fill(null),
    ['wP','wP','wP','wP','wP','wP','wP','wP'],
    ['wR','wN','wB','wQ','wK','wB','wN','wR']
  ];
  cursor = { r: 0, c: 0 };
  selected = null;
  turn = 'w';
  score = 0;
  log = ["🎮 Игра началась! Ход белых."];
  render();
  updateInfo();
  document.getElementById('log').textContent = log.join('\n');
}

function render() {
  const el = document.getElementById('board');
  el.innerHTML = '';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = document.createElement('div');
      cell.className = `cell ${(r + c) % 2 === 0 ? 'light' : 'dark'}`;
      cell.dataset.r = r;
      cell.dataset.c = c;
      cell.textContent = board[r][c] ? PIECES[board[r][c]] : '';

      if (cursor.r === r && cursor.c === c) cell.classList.add('cursor');
      if (selected && selected.r === r && selected.c === c) cell.classList.add('selected');
      if (selected && isValidMove(selected.r, selected.c, r, c, selected.piece)) {
        cell.classList.add('valid-hint');
      }

      cell.onclick = () => handleCellClick(r, c);
      el.appendChild(cell);
    }
  }
}

function handleCellClick(r, c) {
  cursor = { r, c };
  const piece = board[r][c];

  if (!selected) {
    if (piece && piece[0] === turn) {
      selected = { r, c, piece };
      addLog(`Выбрана фигура: ${PIECES[piece]}`);
    }
  } else {
    if (piece && piece[0] === turn) {
      selected = { r, c, piece };
      addLog(`Смена выбора: ${PIECES[piece]}`);
    } else if (isValidMove(selected.r, selected.c, r, c, selected.piece)) {
      executeMove(selected.r, selected.c, r, c);
      selected = null;
    } else {
      addLog("❌ Недопустимый ход!");
    }
  }
  render();
}

function handleKey(e) {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
    e.preventDefault(); 
  }

  let { r, c } = cursor;
  if (e.key === 'ArrowUp' && r > 0) r--;
  if (e.key === 'ArrowDown' && r < 7) r++;
  if (e.key === 'ArrowLeft' && c > 0) c--;
  if (e.key === 'ArrowRight' && c < 7) c++;
  cursor = { r, c };

  if (e.key === 'Enter' || e.key === ' ') {
    handleCellClick(r, c);
  }
  render();
}

function isValidMove(r1, c1, r2, c2, piece) {
  if (r1 === r2 && c1 === c2) return false;
  const target = board[r2][c2];
  if (target && target[0] === piece[0]) return false;

  const dr = r2 - r1;
  const dc = c2 - c1;
  const type = piece[1];
  const color = piece[0];

  switch (type) {
    case 'P': {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      if (dc === 0 && !target) {
        if (dr === dir) return true;
        if (r1 === startRow && dr === dir * 2 && !board[r1 + dir][c1]) return true;
      }
      if (Math.abs(dc) === 1 && dr === dir && target) return true;
      return false;
    }
    case 'R':
      return (dr === 0 || dc === 0) && !isPathBlocked(r1, c1, r2, c2);
    case 'N':
      return (Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2);
    case 'B':
      return Math.abs(dr) === Math.abs(dc) && !isPathBlocked(r1, c1, r2, c2);
    case 'Q':
      return (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) && !isPathBlocked(r1, c1, r2, c2);
    case 'K':
      return Math.abs(dr) <= 1 && Math.abs(dc) <= 1;
    default:
      return false;
  }
}

function isPathBlocked(r1, c1, r2, c2) {
  const dr = Math.sign(r2 - r1);
  const dc = Math.sign(c2 - c1);
  let r = r1 + dr, c = c1 + dc;
  while (r !== r2 || c !== c2) {
    if (board[r][c]) return true;
    r += dr;
    c += dc;
  }
  return false;
}

function executeMove(r1, c1, r2, c2) {
  const target = board[r2][c2];
  if (target) {
    const points = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
    score += points[target[1]] || 0;
    addLog(`⚔️ Взятие: ${PIECES[target]}`);
    const cell = document.querySelector(`.cell[data-r="${r2}"][data-c="${c2}"]`);
    if (cell) cell.classList.add('capture');
  }

  board[r2][c2] = board[r1][c1];
  board[r1][c1] = null;
  addLog(`${PIECES[board[r2][c2]]} (${r1},${c1}) → (${r2},${c2})`);


  setTimeout(() => {
    if (target && target[1] === 'K') {
      alert(`🏆 Победа! ${turn === 'w' ? 'Белые' : 'Чёрные'} захватили короля!`);
      initBoard();
    } else {
      turn = turn === 'w' ? 'b' : 'w';
      updateInfo();
      render();
    }
  }, target ? 400 : 150);
}

function updateInfo() {
  document.getElementById('info').textContent = `Ход: ${turn === 'w' ? 'Белые' : 'Чёрные'} | Счёт: ${score}`;
}

function addLog(msg) {
  log.push(msg);
  document.getElementById('log').textContent = log.join('\n');
}

function resetGame() {
  initBoard();
}

document.addEventListener('keydown', handleKey);
document.addEventListener('DOMContentLoaded', initBoard);