const letters = ['I', 'G', 'H', 'N', 'S', 'T', 'W'];

const levels = [
  { words: { 3: ['WIG', 'HIT', 'SIT'], 4: ['TWIG', 'THIN', 'WING'], 5: ['NIGHT', 'THING', 'STING'] } },
  { words: { 3: ['TIN', 'WIN', 'SIN'], 4: ['HINT', 'WINS', 'SIGN'], 5: ['SWING', 'WHIST', 'SIGHT'] } }
];

let currentLevel = 0;
let typed = [];
let usedBtns = [];
let foundWords = new Set();
let pastLevelWords = new Set();
let timerInterval;
let timerSeconds = 0;

document.addEventListener('DOMContentLoaded', function () {
  const board = document.getElementById('word-board');
  const inputBox = document.getElementById('input-display');
  const msg = document.getElementById('msg-bar');
  const grid = document.getElementById('letter-grid');
  const enterBtn = document.getElementById('enter-btn');
  const deleteBtn = document.getElementById('delete-btn');
  const nextLvlBtn = document.getElementById('next-lvl-btn');
  const timerDisplay = document.getElementById('timer');

  // --- HELPER FUNCTION ---
  function showMsg(text, color) {
    msg.textContent = text;
    msg.style.color = color;
  }

  // --- GAME FUNCTIONS ---
  function startTimer() {
    clearInterval(timerInterval);
    timerSeconds = 0;
    timerInterval = setInterval(() => {
      timerSeconds++;
      const mins = Math.floor(timerSeconds / 60);
      const secs = timerSeconds % 60;
      timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
  }

  function startLevel() {
    foundWords.forEach(word => pastLevelWords.add(word));
    foundWords.clear();
    typed = [];
    usedBtns = [];
    if (nextLvlBtn) nextLvlBtn.style.display = 'none';

    const shuffled = [...letters].sort(() => Math.random() - 0.5);
    renderLetterGrid(shuffled);
    buildBoard();
    renderInput();
    showMsg("LEVEL " + (currentLevel + 1), "#2e8bff");
  }

  function renderLetterGrid(shuffledLetters) {
    grid.innerHTML = '';
    shuffledLetters.forEach((char, index) => {
      const btn = document.createElement('button');
      btn.className = 'letter-btn';
      btn.textContent = char;
      btn.addEventListener('click', () => {
        if (typed.length < 7 && !btn.classList.contains('used')) {
          typed.push(char);
          usedBtns.push(index);
          btn.classList.add('used');
          renderInput();
        }
      });
      grid.appendChild(btn);
    });
  }

  function buildBoard() {
    board.innerHTML = '';
    const targetWords = levels[currentLevel].words;
    [3, 4, 5].forEach(len => {
      const group = document.createElement('div');
      group.className = 'word-group';
      group.innerHTML = `<div class="group-label">${len} LETTER WORDS</div><div class="word-slots-row"></div>`;
      const row = group.querySelector('.word-slots-row');
      targetWords[len].forEach(word => {
        const slot = document.createElement('div');
        slot.className = 'word-slot';
        slot.dataset.word = word;
        for (let i = 0; i < len; i++) slot.innerHTML += '<div class="board-cell"></div>';
        row.appendChild(slot);
      });
      board.appendChild(group);
    });
  }

  function renderInput() {
    const tiles = inputBox.querySelectorAll('.input-tile');
    tiles.forEach((tile, i) => tile.textContent = typed[i] || '');
  }

  // --- CONTROLS ---
  enterBtn.addEventListener('click', () => {
    const word = typed.join('');
    const allTargets = Object.values(levels[currentLevel].words).flat();

    if (allTargets.includes(word) && !foundWords.has(word) && !pastLevelWords.has(word)) {
      foundWords.add(word);
      const slot = board.querySelector(`[data-word="${word}"]`);
      [...slot.children].forEach((cell, i) => { cell.textContent = word[i]; cell.classList.add('revealed'); });
      
      showMsg("CORRECT! ✨", "#4caf50");
      clearTyped();

      if (allTargets.every(w => foundWords.has(w))) {
        setTimeout(() => {
          if (currentLevel < levels.length - 1) {
            showMsg("LEVEL COMPLETE! 🎉", "#4caf50");
            nextLvlBtn.style.display = 'block';
          } else {
            stopTimer();
            const timeDisplay = `${Math.floor(timerSeconds/60)}:${String(timerSeconds%60).padStart(2, '0')}`;
            const victoryMsg = document.getElementById('victory-msg');
            if(victoryMsg) victoryMsg.textContent = `You've conquered all levels in ${timeDisplay} minutes!`;
            document.getElementById('victory-overlay').classList.add('show');
            
            const username = localStorage.getItem("username") || "Anonymous";
            if (typeof saveScore === 'function') saveScore(username, timerSeconds);
          }
        }, 800);
      }
    } else {
      showMsg("Try again!", "#c45070");
      clearTyped();
    }
  });

  deleteBtn.addEventListener('click', () => {
    typed.pop();
    const lastIdx = usedBtns.pop();
    const btn = grid.querySelectorAll('.letter-btn')[lastIdx];
    if (btn) btn.classList.remove('used');
    renderInput();
  });

  nextLvlBtn.addEventListener('click', () => {
    currentLevel++;
    startLevel();
  });

  function clearTyped() {
    typed = [];
    usedBtns = [];
    grid.querySelectorAll('.letter-btn').forEach(b => b.classList.remove('used'));
    renderInput();
  }

  // --- INITIALIZATION ---
  startTimer();
  startLevel();
});

function finishAndReload() {
    window.location.href = 'username.html';
}

function finishAndHome() {
    window.location.href = 'index.html';
}


function saveUserScore() {
    const username = localStorage.getItem("username") || "Anonymous";
    if (typeof saveScore === 'function') {
        saveScore(username, timerSeconds);
    }
}