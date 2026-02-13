const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#status");
const restartButton = document.querySelector("#restart");

let currentPlayer = "X";
let gameActive = true;

// Detect Mode from URL
const urlParams = new URLSearchParams(window.location.search);
let mode = urlParams.get("mode"); // "pvp" or "ai"

// Win Patterns
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]
];

// Show Mode Status
if (mode === "pvp") {
  statusText.textContent = "Player X Turn (PvP)";
} else {
  statusText.textContent = "Player X Turn (vs Computer 🤖)";
}

// Cell Click Event
cells.forEach((cell) => {
  cell.addEventListener("click", () => {

    if (!gameActive) return;
    if (cell.textContent !== "") return;

    // AI mode: player only plays X
    if (mode === "ai" && currentPlayer === "O") return;

    // Place Mark
    cell.textContent = currentPlayer;

    checkWinner();
    if (!gameActive) return;

    // Switch Turn
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    // PvP Mode
    if (mode === "pvp") {
      statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }

    // AI Mode → Computer Plays
    if (mode === "ai" && currentPlayer === "O") {
      statusText.textContent = "Computer's Turn 🤖";
      setTimeout(computerMove, 500);
    }
  });
});

// ✅ Smart Computer Move
function computerMove() {

  // 1️⃣ Win if possible
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;

    let values = [
      cells[a].textContent,
      cells[b].textContent,
      cells[c].textContent
    ];

    if (values.filter(v => v === "O").length === 2 &&
        values.includes("")) {

      let emptyIndex = pattern[values.indexOf("")];
      cells[emptyIndex].textContent = "O";

      checkWinner();
      switchBack();
      return;
    }
  }

  // 2️⃣ Block Player Win
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;

    let values = [
      cells[a].textContent,
      cells[b].textContent,
      cells[c].textContent
    ];

    if (values.filter(v => v === "X").length === 2 &&
        values.includes("")) {

      let emptyIndex = pattern[values.indexOf("")];
      cells[emptyIndex].textContent = "O";

      checkWinner();
      switchBack();
      return;
    }
  }

  // 3️⃣ Random Move
  let emptyCells = [];

  cells.forEach((cell, index) => {
    if (cell.textContent === "") {
      emptyCells.push(index);
    }
  });

  let randomIndex =
    emptyCells[Math.floor(Math.random() * emptyCells.length)];

  cells[randomIndex].textContent = "O";

  checkWinner();
  switchBack();
}

// Switch Back to Player
function switchBack() {
  if (gameActive) {
    currentPlayer = "X";
    statusText.textContent = "Player X Turn";
  }
}

// Winner Check + Highlight
function checkWinner() {

  for (let pattern of winPatterns) {

    const [a, b, c] = pattern;
    let val1 = cells[a].textContent;

    if (
      val1 !== "" &&
      val1 === cells[b].textContent &&
      val1 === cells[c].textContent
    ) {
      statusText.textContent = `🎉 Player ${val1} Wins!`;

      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");

      gameActive = false;
      return;
    }
  }

  // Draw Check
  let allFilled = true;

  cells.forEach(cell => {
    if (cell.textContent === "") allFilled = false;
  });

  if (allFilled) {
    statusText.textContent = "😐 It's a Draw!";
    gameActive = false;
  }
}

// Restart Game
function restartGame() {

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });

  currentPlayer = "X";
  gameActive = true;

  if (mode === "pvp") {
    statusText.textContent = "Player X Turn (PvP)";
  } else {
    statusText.textContent = "Player X Turn (vs Computer 🤖)";
  }
}

// Restart Button
restartButton.addEventListener("click", restartGame);
