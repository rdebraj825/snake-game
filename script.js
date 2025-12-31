const board = document.getElementById("game_board");
const instruction = document.getElementById("game_instruction");
const logo = document.getElementById("logo");
const score = document.getElementById("score");
const highestScore = document.getElementById("high_score");
let snake = [{ x: 10, y: 10 }];
let food = generateFood();
let direction = "right";
let gameInterval = null;
let gameSpeedDelay = 200;
let gameStarted = false;
let highScore = 0;

// generate random food position;
function generateFood() {
  const x = Math.floor(Math.random() * 20) + 1;
  const y = Math.floor(Math.random() * 20) + 1;
  return { x, y };
}

// create snake or food body part
function createGameElement(tag, className) {
  const element = document.createElement(tag);
  element.classList.add(className);
  return element;
}

// create snake or food position
function setPosition(ele, position) {
  ele.style.gridColumn = position.x;
  ele.style.gridRow = position.y;
}

// draw snake
function drawSnake() {
  if (gameStarted) {
    snake.forEach((sn) => {
      const snElement = createGameElement("div", "snake"); // create snake body
      setPosition(snElement, sn); // set snake position
      board.appendChild(snElement);
    });
  }
}

// draw food
function drawFood() {
  if (gameStarted) {
    const foodElement = createGameElement("div", "food");
    setPosition(foodElement, food);
    board.appendChild(foodElement);
  }
}

// draw board
function drawBoard() {
  board.innerHTML = ``; // reset board before each game
  drawSnake();
  drawFood();
  updateScore();
}

function increaseSpeed() {
  if (gameSpeedDelay > 150) {
    gameSpeedDelay -= 5;
  } else if (gameSpeedDelay > 100) {
    gameSpeedDelay -= 3;
  } else if (gameSpeedDelay > 50) {
    gameSpeedDelay -= 2;
  } else if (gameSpeedDelay > 25) {
    gameSpeedDelay -= 1;
  }
}

function updateScore() {
  const currentScore = snake.length - 1;
  score.textContent = currentScore.toString().padStart(3, "0");
}

function updateHighScore() {
  const currentScore = snake.length - 1;
  if (currentScore > highScore) {
    highScore = currentScore;
    highestScore.textContent = highScore.toString().padStart(3, "0");
    highestScore.style.display = "block";
  }
}

function stopGame() {
  clearInterval(gameInterval);
  gameStarted = false;
  instruction.style.display = "block";
  logo.style.display = "block";
}
function resetGame() {
  updateHighScore();
  stopGame();
  snake = [{ x: 10, y: 10 }];
  food = generateFood();
  direction = "right";
  gameSpeedDelay = 200;
  updateScore();
}

function checkCollision() {
  const head = snake[0];

  if (head.x < 1 || head.x > 20 || head.y < 1 || head.y > 20) {
    resetGame();
  }

  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      resetGame();
    }
  }
}

function move() {
  const head = { ...snake[0] };
  switch (direction) {
    case "right":
      head.x++;
      break;
    case "left":
      head.x--;
      break;
    case "up":
      head.y--;
      break;
    case "down":
      head.y++;
      break;
  }
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    food = generateFood();
    increaseSpeed();
    clearInterval(gameInterval);
    gameInterval = setInterval(() => {
      move();
      checkCollision();
      drawBoard();
    }, gameSpeedDelay);
  } else {
    snake.pop();
  }
}

function startGame() {
  gameStarted = true;
  instruction.style.display = "none";
  logo.style.display = "none";
  gameInterval = setInterval(() => {
    move();
    checkCollision();
    drawBoard();
  }, gameSpeedDelay);
}

function handleKeyPress(event) {
  if (
    (!gameStarted && event.code === "Space") ||
    (!gameStarted && event.key === " ")
  ) {
    startGame();
  } else {
    switch (event.key) {
      case "ArrowUp":
        direction = "up";
        break;
      case "ArrowDown":
        direction = "down";
        break;
      case "ArrowRight":
        direction = "right";
        break;
      case "ArrowLeft":
        direction = "left";
        break;
    }
  }
}

document.addEventListener("keydown", handleKeyPress);
