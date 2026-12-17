// Find the phone and the score on the page
const phone = document.querySelector("#phone");
const scoreText = document.querySelector("#score");
const timeText = document.querySelector("#time");
const message = document.querySelector("#message");
const startButton = document.querySelector("#start");

// Start at zero
let score = 0;

// Set time to 30 seconds
let timeLeft = 30;

// Is it a phone right now or a calculator?
let isPhone = true;

// Jump to a random spot
function movePhone() {
    phone.style.left = Math.random() * 80 + "%";
    phone.style.top = 20 + Math.random() * 60 + "%";
    isPhone = Math.random() < 0.7;

    if (isPhone) {
        phone.textContent = "📱";
    } else {
        phone.textContent = "🧮";
    }
}

// When the phone is clicked, add 1 and show it
phone.addEventListener("click", () => {
    if (isPhone) {
        score = score + 1;
    } else {
        score = score - 3;
    }

    scoreText.textContent = score;
    movePhone();  
});

// The two timers, created fresh each round
let mover;
let countdown;

// Set everything back and begin a round
function startGame() {
    score = 0;
    timeLeft = 30;
    scoreText.textContent = score;
    timeText.textContent = timeLeft;
    message.textContent = "";

    phone.style.display = "block";
    startButton.style.display = "none";

    mover = setInterval(movePhone, 1000);
    countdown = setInterval(tick, 1000);
}

function tick() {
    timeLeft = timeLeft - 1;
    timeText.textContent = timeLeft;

    if (timeLeft === 0) {
        clearInterval(countdown);
        clearInterval(mover);
        phone.style.display = "none";
        message.textContent = `Time's up! You scored ${score} points.`;
        startButton.style.display = "block";
        startButton.textContent = "Play Again";
    }
}

// Start the game when the button is clicked
startButton.addEventListener("click", startGame);