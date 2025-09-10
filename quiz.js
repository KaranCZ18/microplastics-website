const questions = [
    {
        question: "What are microplastics?",
        options: ["Small pieces of plastic", "Large chunks of plastic", "Metal particles"],
        answer: "Small pieces of plastic"
    },
    {
        question: "Can microplastics be found in drinking water?",
        options: ["Yes", "No", "Only in seawater"],
        answer: "Yes"
    },
    {
        question: "Are microplastics harmful to human health?",
        options: ["Yes", "No", "Not sure"],
        answer: "Yes"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10;
let timer;

// Start the quiz
function startQuiz() {
    displayQuestion();
    startTimer();
}

// Display the question
function displayQuestion() {
    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");

    questionElement.innerText = questions[currentQuestionIndex].question;
    optionsElement.innerHTML = "";

    questions[currentQuestionIndex].options.forEach(option => {
        const button = document.createElement("button");
        button.classList.add("btn");
        button.innerText = option;
        button.onclick = selectAnswer;
        optionsElement.appendChild(button);
    });
    document.getElementById("next-btn").disabled = true;
}

// Select an answer
function selectAnswer(event) {
    const selectedOption = event.target;
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (selectedOption.innerText === correctAnswer) {
        score++;
    }

    clearInterval(timer);
    document.getElementById("next-btn").disabled = false;
}

// Move to the next question
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        timeLeft = 10;
        displayQuestion();
        startTimer();
    } else {
        showResults();
    }
}

// Start a 10-second timer for each question
function startTimer() {
    document.getElementById("timer").innerText = `Time left: ${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Time left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

// Display final results
function showResults() {
    document.getElementById("question-container").style.display = "none";
    document.getElementById("next-btn").style.display = "none";
    document.getElementById("timer").style.display = "none";
    document.getElementById("result").innerText = `You scored ${score} out of ${questions.length}.`;
}

// Initialize the quiz
startQuiz();
