const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const boardEl = document.getElementById("board");
const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;

function checkWinner() {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

function isDraw() {
  return board.every((cell) => cell !== null);
}

function handleCellClick(event) {
  const index = Number(event.currentTarget.dataset.index);
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  event.currentTarget.textContent = currentPlayer;
  event.currentTarget.classList.add(currentPlayer.toLowerCase());
  event.currentTarget.disabled = true;

  const result = checkWinner();
  if (result) {
    gameOver = true;
    statusEl.textContent = `${result.player} wins!`;
    statusEl.classList.add("win");
    result.line.forEach((i) => cells[i].classList.add("win-cell"));
    cells.forEach((cell) => (cell.disabled = true));
    return;
  }

  if (isDraw()) {
    gameOver = true;
    statusEl.textContent = "It's a draw!";
    statusEl.classList.add("win");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `${currentPlayer}'s turn`;
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  statusEl.textContent = "X's turn";
  statusEl.classList.remove("win");
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "win-cell");
  });
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
