const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 600;

let blocks = [];
let currentBlock = null;
let score = 0;
let gameOver = false;

// Block constructor
class Block {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.dy = 2;
    this.landed = false;
  }

  update() {
    if (!this.landed) {
      this.y += this.dy;
      // Stop if touching bottom
      if (this.y + this.size >= canvas.height) {
        this.y = canvas.height - this.size;
        this.landed = true;
        this.freeze();
      }
      // Stop if touching another block
      for (let b of blocks) {
        if (
          this !== b &&
          !b.falling &&
          this.y + this.size >= b.y &&
          this.x < b.x + b.size &&
          this.x + this.size > b.x
        ) {
          this.y = b.y - this.size;
          this.landed = true;
          this.freeze();
        }
      }
    }
  }

  freeze() {
    blocks.push(this);
    currentBlock = new Block(
      Math.random() * (canvas.width - 40),
      0,
      40
    );
    score++;
    document.getElementById("score").textContent = score;
  }

  draw() {
    ctx.fillStyle = "#444";
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }
}

// Start game
function init() {
  blocks = [];
  score = 0;
  gameOver = false;
  currentBlock = new Block(canvas.width / 2 - 20, 0, 40);
  document.getElementById("score").textContent = score;
}

// Game loop
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameOver) {
    if (currentBlock) {
      currentBlock.update();
      currentBlock.draw();
    }
    for (let b of blocks) {
      b.draw();
    }

    // Game over if tower reaches top
    for (let b of blocks) {
      if (b.y <= 0) {
        gameOver = true;
      }
    }
  } else {
    ctx.fillStyle = "red";
    ctx.font = "24px Arial";
    ctx.fillText("Game Over!", canvas.width / 2 - 60, canvas.height / 2);
  }

  requestAnimationFrame(gameLoop);
}

// Controls
document.addEventListener("keydown", (e) => {
  if (!currentBlock) return;
  if (e.key === "ArrowLeft") currentBlock.x -= 20;
  if (e.key === "ArrowRight") currentBlock.x += 20;
});

document.getElementById("restartBtn").addEventListener("click", init);

// Start
init();
gameLoop();
