// ------------------
// ELEMENTS
// ------------------
const player = document.getElementById("player");
const startBtn = document.getElementById("startBtn");
const menu = document.getElementById("menu");
const scoreDiv = document.getElementById("score");
const gameArea = document.getElementById("gameArea");
const tapMessage = document.getElementById("tapMessage");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

// ------------------
// SOUND EFFECTS
// ------------------
const hitSound = new Audio("173859__jivatma07__j1game_over_mono.wav"); // Game Over sound

// ------------------
// VARIABLES
// ------------------
let playerX = window.innerWidth / 2 - 25;
let enemies = [];
let score = 0;
let gameOver = false;
let gameStarted = false;
let gameInterval;

// ------------------
// INITIAL STATE
// ------------------
player.style.display = "none";
scoreDiv.style.display = "none";
tapMessage.style.display = "none";
gameOverScreen.style.display = "none";

// ------------------
// PLAYER MOVEMENT
// ------------------
function movePlayer(x) {
  playerX = x - 25;
  if (playerX < 0) playerX = 0;
  if (playerX > window.innerWidth - 50) playerX = window.innerWidth - 50;
  player.style.left = playerX + "px";
}

document.addEventListener("touchstart", e => {
  movePlayer(e.touches[0].clientX);

  // start gameplay on first tap
  if (!gameStarted && tapMessage.style.display === "block") {
    tapMessage.style.display = "none";
    startGameplay();
  }
});

document.addEventListener("touchmove", e => movePlayer(e.touches[0].clientX));

// ------------------
// CREATE ENEMY
// ------------------
function createEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");
  const size = 30 + Math.random() * 20;
  enemy.style.width = size + "px";
  enemy.style.height = size + "px";
  enemy.style.left = Math.random() * (window.innerWidth - size) + "px";
  enemy.style.top = "0px";
  gameArea.appendChild(enemy);
  enemies.push(enemy);
}

// ------------------
// GAME LOOP
// ------------------
function gameLoop() {
  if (gameOver) return;

  const speed = 5 + Math.floor(score / 10); // increase speed with score

  enemies.forEach((enemy, index) => {
    const y = enemy.offsetTop + speed;
    enemy.style.top = y + "px";

    // COLLISION
    if (
      y + parseInt(enemy.style.height) > player.offsetTop &&
      enemy.offsetLeft < playerX + 50 &&
      enemy.offsetLeft + parseInt(enemy.style.width) > playerX
    ) {
      endGame(); // call the correct endGame function
    }

    // REMOVE IF OFF SCREEN
    if (y > window.innerHeight) {
      enemy.remove();
      enemies.splice(index, 1);
      score++;
      scoreDiv.innerText = "Score: " + score;
    }
  });

  requestAnimationFrame(gameLoop);
}

// ------------------
// START BUTTON
// ------------------
startBtn.addEventListener("click", () => {
  menu.style.display = "none";
  player.style.display = "block";
  scoreDiv.style.display = "block";
  tapMessage.style.display = "block";
});

// ------------------
// ACTUAL GAMEPLAY START
// ------------------
function startGameplay() {
  gameStarted = true;
  gameOver = false;
  score = 0;
  enemies.forEach(e => e.remove());
  enemies = [];
  scoreDiv.innerText = "Score: 0";

  // spawn enemies
  gameInterval = setInterval(() => {
    if (!gameOver) {
      createEnemy();
      if (Math.random() < 0.5) createEnemy(); // optional second enemy
    }
  }, 1000);

  gameLoop();
}

// ------------------
// END GAME
// ------------------
function endGame() {
  gameOver = true;
  clearInterval(gameInterval);

  // play Game Over sound
  hitSound.currentTime = 0; // restart sound in case replay
  hitSound.play();

  // freeze enemies visually
  enemies.forEach(e => {
    e.style.top = e.offsetTop + "px";
  });

  // show Game Over screen
  finalScore.innerText = "Score: " + score;
  gameOverScreen.style.display = "block";
}

// ------------------
// RESTART BUTTON
// ------------------
restartBtn.addEventListener("click", () => {
  gameOverScreen.style.display = "none";
  menu.style.display = "block";
  player.style.display = "none";
  scoreDiv.style.display = "none";
  tapMessage.style.display = "none";
  gameStarted = false;

  // remove remaining enemies
  enemies.forEach(e => e.remove());
  enemies = [];
  score = 0;
  scoreDiv.innerText = "Score: 0";
});