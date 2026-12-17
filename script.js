// Find the phone and the score on the page
const scoreText = document.querySelector("#score");
const timeText = document.querySelector("#time");
const message = document.querySelector("#message");
const startButton = document.querySelector("#start");

// Start at zero
let score = 0;

// Set time to 30 seconds
let timeLeft = 30;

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

    startButton.style.display = "none";

    mover = setInterval(addItem, 350);
    countdown = setInterval(tick, 1000);
}

function tick() {
    timeLeft = timeLeft - 1;
    timeText.textContent = timeLeft;

    if (timeLeft === 0) {
        clearInterval(countdown);
        clearInterval(mover);
        classroom.textContent = "";
        message.textContent = `Time's up! You scored ${score} points.`;
        startButton.style.display = "block";
        startButton.textContent = "Play Again";
    }
}

// Start the game when the button is clicked
startButton.addEventListener("click", startGame);

// The box that holds the new phones
const classroom = document.querySelector("#classroom");

// Make a new phone and put it in the classroom
function addItem() {
    const isPhone = Math.random() < 0.7;
    const item = document.createElement("button");   // make a button
    item.className = "item";                         // give it the .item style
    item.textContent = isPhone ? "📱" : "🧮";         // put a phone or calculator on it
    item.style.left = Math.random() * 80 + "%";      // random spot across
    item.style.top = 20 + Math.random() * 60 + "%";  // random spot down
    // when this phone is clicked
    item.addEventListener("click", () => {
        if (isPhone) {
            score = score + 1;
        } else {
            score = score - 3;
        }
        scoreText.textContent = score;
        item.remove();                                  // remove it from the page
    });
    classroom.append(item);                          // put it on the page

    // Disappear after 0.9 seconds
    setTimeout(() => {
        item.remove();
    }, 900);
}
