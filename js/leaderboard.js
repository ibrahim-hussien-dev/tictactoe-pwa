// leaderboard.js — Reads and displays scores from localStorage

// --- DOM references ---
const xWinsEl = document.getElementById('xWins');
const oWinsEl = document.getElementById('oWins');
const drawsEl  = document.getElementById('draws');
const resetBtn = document.getElementById('resetBtn');

// --- Load and display scores on page load ---
function loadScores() {
  const raw = localStorage.getItem('tttScores');

  if (!raw) {
    // No games played yet — show zeros
    xWinsEl.textContent = '0';
    oWinsEl.textContent = '0';
    drawsEl.textContent  = '0';
    return;
  }

  const scores = JSON.parse(raw);
  xWinsEl.textContent = scores.xWins || 0;
  oWinsEl.textContent = scores.oWins || 0;
  drawsEl.textContent  = scores.draws  || 0;
}

// --- Reset all scores ---
resetBtn.addEventListener('click', () => {
  // Remove scores from storage
  localStorage.removeItem('tttScores');

  // Update display back to zero
  xWinsEl.textContent = '0';
  oWinsEl.textContent = '0';
  drawsEl.textContent  = '0';

  console.log('Leaderboard reset');
});

// Run on page load
loadScores();
