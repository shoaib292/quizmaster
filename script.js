
const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Hyderabad", "Chennai"],
        answer: "New Delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "Who developed JavaScript?",
        options: ["James Gosling", "Brendan Eich", "Dennis Ritchie", "Guido van Rossum"],
        answer: "Brendan Eich"
    },
    {
        question: "How many days are there in a leap year?",
        options: ["365", "366", "364", "360"],
        answer: "366"
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: "Pacific Ocean"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "What is the national animal of India?",
        options: ["Lion", "Tiger", "Elephant", "Peacock"],
        answer: "Tiger"
    },
    {
        question: "Which device is called the brain of a computer?",
        options: ["Monitor", "Keyboard", "CPU", "Mouse"],
        answer: "CPU"
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: "Carbon dioxide"
    }
];

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const timerDisplay = document.getElementById("timer");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const progress = document.getElementById("progress");

const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);

    answered = false;
    timeLeft = 15;

    nextButton.disabled = true;
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = current.question;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsContainer.appendChild(button);
    });

    updateTimer();
    timerInterval = setInterval(countdown, 1000);
}

function updateTimer() {
    timerDisplay.textContent = `Time: ${timeLeft}s`;
}

function countdown() {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        revealCorrectAnswer();
    }
}

function selectAnswer(button, selectedOption) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedOption === correctAnswer) {
        score++;
        button.classList.add("correct");
    } else {
        button.classList.add("wrong");
    }

    highlightCorrectAnswer();
    nextButton.disabled = false;
}

function revealCorrectAnswer() {
    if (answered) return;

    answered = true;

    highlightCorrectAnswer();
    nextButton.disabled = false;
}

function highlightCorrectAnswer() {
    const correctAnswer = questions[currentQuestion].answer;

    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    allButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.textContent = `${score} / ${questions.length}`;

    if (score === 10) {
        resultMessage.textContent = "Excellent! Perfect score!";
    } else if (score >= 7) {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if (score >= 4) {
        resultMessage.textContent = "Good effort! Keep learning!";
    } else {
        resultMessage.textContent = "Keep practising. You can do better!";
    }
}

restartButton.addEventListener("click", startQuiz);

// Start the quiz when the page loads.
startQuiz();
