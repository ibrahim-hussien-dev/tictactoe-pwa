// game.js — Tic Tac Toe game logic

// --- State ---
let gameBoard = ['', '', '', '', '', '', '', '', '']; // 9 empty cells
let currentPlayer = 'X';
let gameOver = false;

// --- DOM references ---
const cells = document.querySelectorAll('.cell');
const turnText = document.getElementById('turnText');
const resultBox = document.getElementById('resultBox');
const resultText = document.getElementById('resultText');
const restartBtn = document.getElementById('restartBtn');

// --- All possible winning combinations (by cell index) ---
const winPatterns = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6], // anti-diagonal
];

// --- Cell click handler ---
cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const index = parseInt(cell.dataset.index);

    // Ignore if cell is already taken or game is finished
    if (gameBoard[index] !== '' || gameOver) return;

    // Place the current player's mark
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer === 'X' ? '✕' : '○';
    cell.classList.add('taken', currentPlayer.toLowerCase());

    // Check for a winner
    const winningCells = getWinningCells();

    if (winningCells) {
      // Highlight the winning cells
      winningCells.forEach(i => cells[i].classList.add('winner-cell'));

      showResult(`Player ${currentPlayer} wins! 🎉`);
      saveScore(currentPlayer === 'X' ? 'xWins' : 'oWins');
      gameOver = true;
      return;
    }

    // Check for a draw (all cells filled, no winner)
    if (!gameBoard.includes('')) {
      showResult("It's a draw! 🤝");
      saveScore('draws');
      gameOver = true;
      return;
    }

    // Switch turns
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    turnText.textContent = `Player ${currentPlayer}'s turn`;
  });
});

// --- Check if any winning pattern is matched ---
function getWinningCells() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (
      gameBoard[a] !== '' &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]
    ) {
      return pattern; // Return the winning indexes
    }
  }
  return null; // No winner yet
}

// --- Show the result message --- 
function showResult(message) {
  resultText.textContent = message;
  resultBox.style.display = 'block';
  turnText.textContent = 'Game over';
}

// --- Save score to localStorage ---
function saveScore(key) {
  // Read current scores (default to 0 if not set yet)
  const scores = getScores();
  scores[key] = (scores[key] || 0) + 1;
  localStorage.setItem('tttScores', JSON.stringify(scores));
}

// --- Read scores from localStorage ---
function getScores() {
  const raw = localStorage.getItem('tttScores');
  if (!raw) return { xWins: 0, oWins: 0, draws: 0 };
  return JSON.parse(raw);
}

// --- Restart game ---
restartBtn.addEventListener('click', resetGame);

function resetGame() {
  // Clear state
  gameBoard = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;

  // Clear the board UI
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell'; // Remove x, o, taken, winner-cell classes
  });

  // Hide result message
  resultBox.style.display = 'none';
  turnText.textContent = "Player X's turn";
}
