const bubbleField = document.getElementById("bubbleField");
const bubbleOrb = document.getElementById("bubbleOrb");
const bubbleStatus = document.getElementById("bubbleStatus");
const bubbleScore = document.getElementById("bubbleScore");
const startBubbleBtn = document.getElementById("startBubbleBtn");
const resetBubbleBtn = document.getElementById("resetBubbleBtn");

let score = 0;
let gameActive = false;
let bubbleTimeout;
let nextBubbleTimeout;

const reactionLimit = 650; 

function saveReactionScore(newScore) {
    let highScore = localStorage.getItem("reactionHighScore");

    if (!highScore || newScore > highScore) {
        localStorage.setItem("reactionHighScore", newScore);
    }
}

function updateScoreDisplay() {
    bubbleScore.textContent = "Score: " + score;
}

function showBubble() {
    if (!gameActive) {
        return;
    }

    const fieldWidth = bubbleField.clientWidth;
    const fieldHeight = bubbleField.clientHeight;
    const orbWidth = bubbleOrb.offsetWidth || 80;
    const orbHeight = bubbleOrb.offsetHeight || 80;

    const maxX = fieldWidth - orbWidth;
    const maxY = fieldHeight - orbHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    bubbleOrb.style.left = randomX + "px";
    bubbleOrb.style.top = randomY + "px";
    bubbleOrb.style.display = "block";

    bubbleStatus.textContent = "Pop it!";

    bubbleTimeout = setTimeout(function () {
        endGame();
    }, reactionLimit);
}

function queueNextBubble() {
    if (!gameActive) {
        return;
    }

    const delay = Math.floor(Math.random() * 900) + 500;

    nextBubbleTimeout = setTimeout(function () {
        showBubble();
    }, delay);
}

function startGame() {
    clearTimeout(bubbleTimeout);
    clearTimeout(nextBubbleTimeout);

    score = 0;
    gameActive = true;
    bubbleOrb.style.display = "none";
    bubbleStatus.textContent = "Get ready...";
    updateScoreDisplay();

    queueNextBubble();
}

function resetGame() {
    clearTimeout(bubbleTimeout);
    clearTimeout(nextBubbleTimeout);

    score = 0;
    gameActive = false;
    bubbleOrb.style.display = "none";
    bubbleStatus.textContent = "Press Start to begin.";
    updateScoreDisplay();
}

function endGame() {
    clearTimeout(bubbleTimeout);
    clearTimeout(nextBubbleTimeout);

    gameActive = false;
    bubbleOrb.style.display = "none";
    bubbleStatus.textContent = "Too slow. Final score: " + score;
    saveReactionScore(score);
}

bubbleOrb.addEventListener("click", function () {
    if (!gameActive) {
        return;
    }

    clearTimeout(bubbleTimeout);

    score++;
    updateScoreDisplay();
    bubbleOrb.style.display = "none";
    bubbleStatus.textContent = "Nice!";

    queueNextBubble();
});

startBubbleBtn.addEventListener("click", startGame);
resetBubbleBtn.addEventListener("click", resetGame);

resetGame();