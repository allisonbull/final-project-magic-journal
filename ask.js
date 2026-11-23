// =====================================================
// ASK PAGE: the magic 8 ball
// =====================================================

var ballButton = document.querySelector(".ball-button");
var questionBox = document.querySelector(".ask-input");
var answerText = document.querySelector(".ask-answer");
var normalHint = questionBox.placeholder;
var isShaking = false;

var answers = [
    "It is certain.",
    "It is decidedly so.",
    "Without a doubt.",
    "Yes, definitely.",
    "You may rely on it.",
    "As I see it, yes.",
    "Most likely.",
    "Outlook good.",
    "Yes.",
    "Signs point to yes.",
    "Reply hazy, try again.",
    "Ask again later.",
    "Better not tell you now.",
    "Cannot predict now.",
    "Concentrate and ask again.",
    "Don't count on it.",
    "My reply is no.",
    "My sources say no.",
    "Outlook not so good.",
    "Very doubtful."
];

// Turns the question box red and shakes it
function showError() {
    questionBox.classList.remove("ask-error");
    void questionBox.offsetWidth; // lets the shake play again on every click
    questionBox.classList.add("ask-error");
    questionBox.placeholder = "Please enter a question . . .";
}

// Puts the question box back to normal
function clearError() {
    questionBox.classList.remove("ask-error");
    questionBox.placeholder = normalHint;
}

function askQuestion() {
    // Ignore clicks while the ball is still shaking
    if (isShaking) {
        return;
    }

    // No question typed: red + shake
    if (questionBox.value.trim() === "") {
        showError();
        return;
    }

    isShaking = true;
    clearError();

    // Start over: first ball back, old answer hidden, ball shakes
    ballButton.classList.remove("answered");
    answerText.classList.remove("ask-answer-show");
    ballButton.classList.add("shaking");

    // When the shake ends: swap to the answer ball and show a random answer
    setTimeout(function () {
        ballButton.classList.remove("shaking");
        ballButton.classList.add("answered");

        var number = Math.floor(Math.random() * answers.length);
        answerText.textContent = answers[number];
        void answerText.offsetWidth; // lets the animation play again
        answerText.classList.add("ask-answer-show");

        questionBox.value = "";
        isShaking = false;
    }, 900);
}

ballButton.addEventListener("click", askQuestion);

// Pressing Enter in the question box asks the question too
questionBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        askQuestion();
    }
});

// Typing again removes the red error
questionBox.addEventListener("input", clearError);