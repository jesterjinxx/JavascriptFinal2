function saveDodgeScore(score) {
    let currentHigh = localStorage.getItem("dodgeHighScore");

    if (!currentHigh || score > currentHigh) {
        localStorage.setItem("dodgeHighScore", score);
    }
}

const canvas = document.getElementById("dodgeCanvas");
const ctx = canvas.getContext("2d");
const statusText = document.getElementById("gameStatus");
const restartBtn = document.getElementById("restartBtn");

let animationId;
let frameNo = 0;
let gameOver = false;
let keys = {};
let obstacles = [];

const playerImg = new Image();
playerImg.src = "media/game-images/treeFrog.png";

const obstacleImg = new Image();
obstacleImg.src = "media/game-images/leafOrb.png";

const player = {
    width: 80,
    height: 80,
    x: canvas.width / 2 - 40,
    y: canvas.height - 100,
    speed: 6
};

window.addEventListener("keydown", function (e) {
    keys[e.keyCode] = true;
});

window.addEventListener("keyup", function (e) {
    keys[e.keyCode] = false;
});

restartBtn.addEventListener("click", restartGame);

function startGame() {
    cancelAnimationFrame(animationId);

    frameNo = 0;
    gameOver = false;
    obstacles = [];
    player.x = canvas.width / 2 - player.width / 2;
    player.y = canvas.height - player.height - 20;

    statusText.textContent = "Use arrow keys to dodge the obstacles!";
    updateGame();
}

function createObstacle() {
    const size = Math.floor(Math.random() * 35) + 35;
    const x = Math.floor(Math.random() * (canvas.width - size));

    obstacles.push({
        x: x,
        y: -size,
        width: size,
        height: size,
        speed: 3
    });
}

function drawPlayer() {
    if (playerImg.complete) {
        ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);
    } else {
        ctx.fillStyle = "white";
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }
}

function drawObstacles() {
    for (let i = 0; i < obstacles.length; i++) {
        const obs = obstacles[i];

        if (obstacleImg.complete) {
            ctx.drawImage(obstacleImg, obs.x, obs.y, obs.width, obs.height);
        } else {
            ctx.fillStyle = "black";
            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        }
    }
}

function updatePlayer() {
    if (keys[37]) {
        player.x -= player.speed;
    }
    if (keys[39]) {
        player.x += player.speed;
    }
    if (keys[38]) {
        player.y -= player.speed;
    }
    if (keys[40]) {
        player.y += player.speed;
    }

    if (player.x < 0) {
        player.x = 0;
    }
    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }
    if (player.y < 0) {
        player.y = 0;
    }
    if (player.y + player.height > canvas.height) {
        player.y = canvas.height - player.height;
    }
}

function updateObstacles() {
    for (let i = 0; i < obstacles.length; i++) {
        obstacles[i].y += obstacles[i].speed;
    }

    obstacles = obstacles.filter(function (obs) {
        return obs.y < canvas.height + obs.height;
    });
}

function checkCollision(a, b) {
    return !(
        a.y + a.height < b.y ||
        a.y > b.y + b.height ||
        a.x + a.width < b.x ||
        a.x > b.x + b.width
    );
}

function drawScore() {
    ctx.fillStyle = "#389900";
    ctx.font = "bold 24px Georgia";
    ctx.fillText("Score: " + frameNo, 20, 35);
}

function updateGame() {
    if (gameOver) {
        return;
    }

    frameNo++;

    if (frameNo === 1 || frameNo % 50 === 0) {
        createObstacle();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updatePlayer();
    updateObstacles();
    drawObstacles();
    drawPlayer();
    drawScore();

    for (let i = 0; i < obstacles.length; i++) {
        if (checkCollision(player, obstacles[i])) {
            endGame();
            return;
        }
    }

    animationId = requestAnimationFrame(updateGame);
}

function endGame() {
    gameOver = true;
    saveDodgeScore(frameNo);
    statusText.textContent = "Game over. Final score: " + frameNo;

    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 34px Georgia";
    ctx.fillText("Game Over", canvas.width / 2 - 95, canvas.height / 2 - 10);

    ctx.font = "bold 22px Georgia";
    ctx.fillText("Score: " + frameNo, canvas.width / 2 - 45, canvas.height / 2 + 25);
}

function restartGame() {
    startGame();
}

playerImg.onload = function () {
    const desiredWidth = 80;
    const aspectRatio = playerImg.naturalHeight / playerImg.naturalWidth;

    player.width = desiredWidth;
    player.height = desiredWidth * aspectRatio;

    startGame();
};

setTimeout(function () {
    if (!animationId && !gameOver) {
        startGame();
    }
}, 300);