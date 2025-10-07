const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let player = { x: 10, y: 150, width: 10, height: 100, dy: 0 };
let ai = { x: 580, y: 150, width: 10, height: 100 };
let ball = { x: 300, y: 200, size: 10, dx: 4, dy: 4 };
let playerScore = 0;
let aiScore = 0;

// Controle do jogador
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") player.dy = -6;
  if (e.key === "ArrowDown") player.dy = 6;
});
document.addEventListener("keyup", () => (player.dy = 0));

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fill();
}

function move() {
  player.y += player.dy;

  if (player.y < 0) player.y = 0;
  if (player.y + player.height > canvas.height) player.y = canvas.height - player.height;

  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.y < 0 || ball.y > canvas.height) ball.dy *= -1;

  // IA básica
  if (ai.y + ai.height / 2 < ball.y) ai.y += 4;
  else ai.y -= 4;

  // Colisões com as raquetes
  if (
    ball.x < player.x + player.width &&
    ball.x > player.x &&
    ball.y > player.y &&
    ball.y < player.y + player.height
  ) {
    ball.dx *= -1;
  }

  if (
    ball.x < ai.x + ai.width &&
    ball.x > ai.x &&
    ball.y > ai.y &&
    ball.y < ai.y + ai.height
  ) {
    ball.dx *= -1;
  }

  // Pontuação
  if (ball.x < 0) {
    aiScore++;
    resetBall();
  }
  if (ball.x > canvas.width) {
    playerScore++;
    resetBall();
  }
}

function resetBall() {
  ball.x = 300;
  ball.y = 200;
  ball.dx *= -1;
  ball.dy = 4 * (Math.random() > 0.5 ? 1 : -1);
}

function drawScore() {
  ctx.font = "20px Arial";
  ctx.fillText(`Jogador: ${playerScore}`, 20, 20);
  ctx.fillText(`Computador: ${aiScore}`, 460, 20);
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawRect(player.x, player.y, player.width, player.height, "white");
  drawRect(ai.x, ai.y, ai.width, ai.height, "white");
  drawCircle(ball.x, ball.y, ball.size, "white");
  drawScore();
  move();
  requestAnimationFrame(update);
}

update();
