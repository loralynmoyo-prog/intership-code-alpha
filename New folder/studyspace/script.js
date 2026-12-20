// ======================================
// STUDYSPACE - SUBJECT DATABASE
// ======================================

const subjects = {
    Primary: [
        {
            name: "Mathematics",
            icon: "🔢",
            questions: [
                { question: "What is 5 + 7?", answer: "12" },
                { question: "What is half of 20?", answer: "10" },
                { question: "How many sides does a triangle have?", answer: "3 sides" },
                { question: "What is 9 x 3?", answer: "27" }
            ]
        },
        {
            name: "Science",
            icon: "🔬",
            questions: [
                { question: "Which planet do we live on?", answer: "Earth" },
                { question: "What do plants need to make food?", answer: "Sunlight, water and carbon dioxide." },
                { question: "Which organ pumps blood?", answer: "The heart." }
            ]
        },
        {
            name: "English",
            icon: "📚",
            questions: [
                { question: "What is a noun?", answer: "A word that names a person, place, animal or thing." },
                { question: "What is the opposite of happy?", answer: "Sad." },
                { question: "What is a verb?", answer: "A word that expresses an action or state." }
            ]
        }
    ],

    Secondary: [
        {
            name: "Business Studies",
            icon: "💼",
            questions: [
                { question: "What is a business?", answer: "An organisation that provides goods or services." },
                { question: "What is entrepreneurship?", answer: "The process of starting and managing a business." },
                { question: "What is marketing?", answer: "Activities used to promote and sell products or services." },
                { question: "What is profit?", answer: "The money left after total costs are subtracted from revenue." },
                { question: "What is a sole trader?", answer: "A business owned and controlled by one person." }
            ]
        },
        {
            name: "Mathematics",
            icon: "📐",
            questions: [
                { question: "What is the formula for the area of a rectangle?", answer: "Length × Width." },
                { question: "What is a prime number?", answer: "A number greater than 1 with exactly two factors." },
                { question: "What is 15% of 200?", answer: "30." }
            ]
        },
        {
            name: "Biology",
            icon: "🧬",
            questions: [
                { question: "What is photosynthesis?", answer: "The process by which green plants make food using light." },
                { question: "What is the basic unit of life?", answer: "The cell." },
                { question: "Which organ pumps blood around the body?", answer: "The heart." }
            ]
        },
        {
            name: "History",
            icon: "🏛️",
            questions: [
                { question: "What is history?", answer: "The study of past events." },
                { question: "What is an archaeological source?", answer: "Physical evidence from the past, such as tools and buildings." },
                { question: "What is a primary historical source?", answer: "Evidence created during the period being studied." }
            ]
        }
    ],

    University: [
        {
            name: "Computer Science",
            icon: "💻",
            questions: [
                { question: "What is an algorithm?", answer: "A step-by-step procedure for solving a problem." },
                { question: "What is a database?", answer: "An organised collection of data." },
                { question: "What does HTML stand for?", answer: "HyperText Markup Language." },
                { question: "What is a variable in programming?", answer: "A named storage location for a value." }
            ]
        },
        {
            name: "Statistics",
            icon: "📊",
            questions: [
                { question: "What is the mean?", answer: "The sum of values divided by the number of values." },
                { question: "What is the median?", answer: "The middle value in an ordered dataset." },
                { question: "What is the mode?", answer: "The value that occurs most frequently." }
            ]
        },
        {
            name: "Economics",
            icon: "📈",
            questions: [
                { question: "What is economics?", answer: "The study of how resources are allocated." },
                { question: "What is inflation?", answer: "A general increase in prices over time." },
                { question: "What is opportunity cost?", answer: "The value of the next best alternative given up." }
            ]
        }
    ],

    General: [
        {
            name: "General Knowledge",
            icon: "🌍",
            questions: [
                { question: "What is the largest ocean?", answer: "The Pacific Ocean." },
                { question: "How many days are in a leap year?", answer: "366 days." },
                { question: "Which planet is known as the Red Planet?", answer: "Mars." },
                { question: "What is the capital of Japan?", answer: "Tokyo." }
            ]
        },
        {
            name: "Technology",
            icon: "🤖",
            questions: [
                { question: "What does AI stand for?", answer: "Artificial Intelligence." },
                { question: "What is the internet?", answer: "A worldwide network of connected computers." },
                { question: "What is cybersecurity?", answer: "The practice of protecting systems and data from digital attacks." }
            ]
        }
    ]
};


// ======================================
// SELECT IMPORTANT HTML ELEMENTS
// ======================================

const levelButtons = document.querySelectorAll(".level-card");
const subjectList = document.getElementById("subject-list");


// ======================================
// DISPLAY SUBJECTS
// ======================================

function displaySubjects(level) {

    const selectedSubjects = subjects[level];

    subjectList.innerHTML = "";

    selectedSubjects.forEach((subject, index) => {

        const card = document.createElement("button");

        card.className = "subject-card";

        card.innerHTML = `
            <span class="subject-icon">${subject.icon}</span>
            <h3>${subject.name}</h3>
            <p>${subject.questions.length} ready-made questions</p>
            <span>Start Studying →</span>
        `;

        card.addEventListener("click", () => {
            openFlashcards(level, index);
        });

        subjectList.appendChild(card);
    });
}


// ======================================
// CHOOSE EDUCATION LEVEL
// ======================================

levelButtons.forEach(button => {

    button.addEventListener("click", () => {

        const level = button.dataset.level;

        levelButtons.forEach(btn => {
            btn.style.borderColor = "transparent";
            btn.style.backgroundColor = "white";
        });

        button.style.borderColor = "#7552b8";
        button.style.backgroundColor = "#eeeaf7";

        displaySubjects(level);

        document.getElementById("subjects").scrollIntoView({
            behavior: "smooth"
        });
    });

});


// ======================================
// OPEN FLASHCARDS
// ======================================

function openFlashcards(level, subjectIndex) {

    const subject = subjects[level][subjectIndex];

    const questions = subject.questions;

    let currentQuestion = 0;
    let answerVisible = false;

    const studyArea = document.createElement("div");

    studyArea.id = "study-area";
    studyArea.className = "study-area";

    studyArea.innerHTML = `
        <h2>${subject.icon} ${subject.name} Flashcards</h2>

        <p class="card-counter"></p>

        <div class="flashcard">
            <h3 class="card-question"></h3>
            <p class="card-answer hidden"></p>
        </div>

        <div class="flashcard-buttons">
            <button class="reveal-button">Show Answer</button>
            <button class="previous-button">Previous</button>
            <button class="next-button">Next</button>
        </div>

        <button class="quiz-button">📝 Take Quiz</button>
    `;

    const oldStudyArea = document.getElementById("study-area");

    if (oldStudyArea) {
        oldStudyArea.remove();
    }

    subjectList.after(studyArea);

    const questionText = studyArea.querySelector(".card-question");
    const answerText = studyArea.querySelector(".card-answer");
    const counter = studyArea.querySelector(".card-counter");

    const revealButton = studyArea.querySelector(".reveal-button");
    const previousButton = studyArea.querySelector(".previous-button");
    const nextButton = studyArea.querySelector(".next-button");


    // DISPLAY CURRENT QUESTION

    function showQuestion() {

        questionText.textContent = questions[currentQuestion].question;

        answerText.textContent = questions[currentQuestion].answer;

        counter.textContent =
            `Card ${currentQuestion + 1} of ${questions.length}`;

        answerText.classList.add("hidden");

        answerVisible = false;

        revealButton.textContent = "Show Answer";
    }


    // REVEAL ANSWER

    revealButton.addEventListener("click", () => {

        answerVisible = !answerVisible;

        answerText.classList.toggle("hidden", !answerVisible);

        revealButton.textContent =
            answerVisible ? "Hide Answer" : "Show Answer";
    });


    // PREVIOUS QUESTION

    previousButton.addEventListener("click", () => {

        currentQuestion =
            (currentQuestion - 1 + questions.length) % questions.length;

        showQuestion();
    });


    // NEXT QUESTION

    nextButton.addEventListener("click", () => {

        currentQuestion =
            (currentQuestion + 1) % questions.length;

        showQuestion();
    });


    // ======================================
    // QUIZ FUNCTION
    // ======================================

    const quizButton = studyArea.querySelector(".quiz-button");

    quizButton.addEventListener("click", startQuiz);

    function startQuiz() {

        let quizIndex = 0;
        let score = 0;

        quizButton.style.display = "none";

        const quizArea = document.createElement("div");
        quizArea.className = "quiz-area";

        studyArea.appendChild(quizArea);

        function displayQuestion() {

            const current = questions[quizIndex];

            const wrongAnswers = questions
                .filter((item, index) => index !== quizIndex)
                .map(item => item.answer);

            const options = [
                current.answer,
                ...wrongAnswers.slice(0, 3)
            ];

            options.sort(() => Math.random() - 0.5);

            quizArea.innerHTML = `
                <h2>📝 Quiz Time!</h2>
                <p>Question ${quizIndex + 1} of ${questions.length}</p>
                <h3>${current.question}</h3>

                <div class="quiz-options">
                    ${options.map((option, index) => `
                        <button class="quiz-option" data-index="${index}">
                            ${option}
                        </button>
                    `).join("")}
                </div>

                <p class="quiz-feedback"></p>
                <button class="quiz-next hidden">Next Question</button>
            `;

            const buttons = quizArea.querySelectorAll(".quiz-option");
            const feedback = quizArea.querySelector(".quiz-feedback");
            const next = quizArea.querySelector(".quiz-next");

            buttons.forEach(button => {

                button.addEventListener("click", () => {

                    if (next.dataset.answered === "yes") return;

                    next.dataset.answered = "yes";

                    const selected = options[Number(button.dataset.index)];

                    if (selected === current.answer) {
                        score++;
                        feedback.textContent = "Correct! 🎉";
                    } else {
                        feedback.textContent =
                            "Incorrect! Correct answer: " + current.answer;
                    }

                    buttons.forEach((btn, index) => {

                        btn.disabled = true;

                        if (options[index] === current.answer) {
                            btn.classList.add("correct");
                        } else if (btn === button) {
                            btn.classList.add("incorrect");
                        }
                    });

                    next.classList.remove("hidden");

                    next.textContent =
                        quizIndex === questions.length - 1
                        ? "See Results"
                        : "Next Question";
                });
            });


            // NEXT QUIZ QUESTION

            next.addEventListener("click", () => {

                quizIndex++;

                if (quizIndex < questions.length) {

                    displayQuestion();

                } else {

                    quizArea.innerHTML = `
                        <h2>Quiz Completed! 🎉</h2>
                        <h3>Your score: ${score} / ${questions.length}</h3>
                        <button class="back-to-cards">Back to Flashcards</button>
                    `;

                    quizArea.querySelector(".back-to-cards")
                        .addEventListener("click", () => {

                            quizArea.remove();

                            quizButton.style.display = "inline-block";
                        });
                }
            });
        }

        displayQuestion();
    }


    // SHOW FIRST FLASHCARD

    showQuestion();

    studyArea.scrollIntoView({
        behavior: "smooth"
    });

}