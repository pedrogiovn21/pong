const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Modo de jogo (definido ao clicar em botão)
let gameMode = null;

// Jogadores e bola
let player, ai, ball;
let playerScore, aiScore;
let maxScore = 5;

// Velocidades e teclas
let keys = {};
let gameSpeed = 4;
let aiSpeed = 3.5;

let gameOver = false;
let animationFrameId = null;

// Inicia o jogo após escolha de modo
function startGame(mode) {
  cancelAnimationFrame(animationFrameId); // para jogo anterior
  gameMode = mode;
  gameOver = false;
  resetGame();
  update();
}

// Reinicia variáveis para nova partida
function resetGame() {
  player = { x: 10, y: 150, width: 10, height: 100, dy: 0 };
  ai = { x: 580, y: 150, width: 10, height: 100 };
  ball = { x: 300, y: 200, size: 10, dx: 4, dy: 4 };
  playerScore = 0;
  aiScore = 0;
  resetBall();
}

// Controles
document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
  if (e.key === "ArrowUp") player.dy = -6;
  if (e.key === "ArrowDown") player.dy = 6;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
  if (e.key === "ArrowUp" || e.key === "ArrowDown") player.dy = 0;
});

// Desenho de elementos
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

// Lógica de movimentação
function move() {
  // Jogador 1
  player.y += player.dy;
  if (player.y < 0) player.y = 0;
  if (player.y + player.height > canvas.height) player.y = canvas.height - player.height;

  // IA ou Jogador 2
  if (gameMode === "2p") {
    if (keys["w"]) ai.y -= 6;
    if (keys["s"]) ai.y += 6;
  } else {
    let target = ball.y - ai.height / 2;
    if (ai.y < target) ai.y += aiSpeed;
    else if (ai.y > target) ai.y -= aiSpeed;
    ai.y += (Math.random() - 0.5) * 2; // erro proposital para dar chance
  }

  if (ai.y < 0) ai.y = 0;
  if (ai.y + ai.height > canvas.height) ai.y = canvas.height - ai.height;

  // Movimento da bola
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Rebater no topo/baixo
  if (ball.y < 0 || ball.y > canvas.height) ball.dy *= -1;

  // Colisão jogador 1
  if (
    ball.x < player.x + player.width &&
    ball.x > player.x &&
    ball.y > player.y &&
    ball.y < player.y + player.height
  ) {
    ball.dx *= -1;
    ball.dx += (ball.dx > 0 ? 0.3 : -0.3);
  }

  // Colisão IA / jogador 2
  if (
    ball.x < ai.x + ai.width &&
    ball.x > ai.x &&
    ball.y > ai.y &&
    ball.y < ai.y + ai.height
  ) {
    ball.dx *= -1;
    ball.dx += (ball.dx > 0 ? 0.3 : -0.3);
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

// Reinicia a bola no centro
function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.dx = gameSpeed * (Math.random() > 0.5 ? 1 : -1);
  ball.dy = gameSpeed * (Math.random() > 0.5 ? 1 : -1);
}

// Desenha o placar
function drawScore() {
  ctx.font = "20px Arial";
  ctx.fillStyle = "white";
  ctx.fillText(`Jogador: ${playerScore}`, 20, 20);
  ctx.fillText(`${gameMode === "ai" ? "Computador" : "Jogador 2"}: ${aiScore}`, 400, 20);
  ctx.fillText(`Modo: ${gameMode === "ai" ? "Contra o Computador" : "2 Jogadores"}`, 180, 390);
}

// Verifica vencedor
function drawWinner() {
  ctx.fillStyle = "white";
  ctx.font = "30px Arial";
  let message = "";
  if (playerScore >= maxScore) message = "Jogador 1 venceu!";
  else if (aiScore >= maxScore) message = `${gameMode === "ai" ? "Computador" : "Jogador 2"} venceu!`;

  if (message) {
    ctx.fillText(message, canvas.width / 2 - ctx.measureText(message).width / 2, canvas.height / 2);
    return true;
  }
  return false;
}

// Loop principal
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawRect(player.x, player.y, player.width, player.height, "white");
  drawRect(ai.x, ai.y, ai.width, ai.height, "white");
  drawCircle(ball.x, ball.y, ball.size, "white");
  drawScore();

  if (!gameOver) {
    move();

    if (drawWinner()) {
      gameOver = true;
      return; // Não chama requestAnimationFrame — espera novo clique
    }

    animationFrameId = requestAnimationFrame(update);
  }
}

// Tela inicial
function drawStartScreen() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "24px Arial";
  ctx.fillStyle = "white";
  ctx.fillText("Escolha um modo para começar", 150, 200);
}

// Exibir ao carregar
drawStartScreen();
