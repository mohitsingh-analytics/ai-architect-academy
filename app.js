const bank = window.QUESTION_BANK;

// --------------------------------------------------
// Application State
// --------------------------------------------------

let list = [];
let i = 0;
let score = 0;
let answered = false;

// --------------------------------------------------
// DOM Elements
// --------------------------------------------------

const quiz = document.querySelector("#quiz");
const topic = document.querySelector("#topic");
const difficulty = document.querySelector("#difficulty");
const progress = document.querySelector("#progress");
const scoreEl = document.querySelector("#score");
const resetButton = document.querySelector("#reset");
const themeButton = document.querySelector("#theme");

// --------------------------------------------------
// Local Storage
// --------------------------------------------------

const COMPLETED_KEY = "ai_architect_academy_completed_questions";

function getCompletedQuestions() {
    return JSON.parse(
        localStorage.getItem(COMPLETED_KEY) || "[]"
    );
}

function saveCompletedQuestion(questionId) {

    const completed = getCompletedQuestions();

    if (!completed.includes(questionId)) {
        completed.push(questionId);
    }

    localStorage.setItem(
        COMPLETED_KEY,
        JSON.stringify(completed)
    );
}

function clearCompletedQuestions() {

    localStorage.removeItem(COMPLETED_KEY);

}

// --------------------------------------------------
// Shuffle
// --------------------------------------------------

function shuffleQuestions(questions) {

    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [
            shuffled[i],
            shuffled[j]
        ] = [
            shuffled[j],
            shuffled[i]
        ];
    }

    return shuffled;
}

// --------------------------------------------------
// Filters
// --------------------------------------------------

function filters() {

    // Topics

    [...new Set(bank.map(x => x.topic))]
        .sort()
        .forEach(x => {

            topic.insertAdjacentHTML(
                "beforeend",
                `<option value="${x}">
                    ${x}
                </option>`
            );

        });


    // Difficulty

    [...new Set(bank.map(x => x.difficulty))]
        .sort()
        .forEach(x => {

            difficulty.insertAdjacentHTML(
                "beforeend",
                `<option value="${x}">
                    ${x}
                </option>`
            );

        });
}

// --------------------------------------------------
// Build Question List
// --------------------------------------------------

function buildQuestionList() {

    const completed =
        getCompletedQuestions();

    list = bank.filter(q => {

        const topicMatch =
            topic.value === "all" ||
            q.topic === topic.value;

        const difficultyMatch =
            difficulty.value === "all" ||
            q.difficulty === difficulty.value;

        const notCompleted =
            !completed.includes(q.id);

        return (
            topicMatch &&
            difficultyMatch &&
            notCompleted
        );

    });

    // Shuffle every newly created question list

    list = shuffleQuestions(list);

    i = 0;

}

// --------------------------------------------------
// Render Question
// --------------------------------------------------

function render() {

    answered = false;

    progress.textContent = list.length
        ? `Question ${i + 1} of ${list.length}`
        : "No questions remaining";

    scoreEl.textContent =
        `Score: ${score}`;


    // No questions remaining

    if (!list.length) {

        quiz.innerHTML = `
            <div class="card">

                <h2>
                    🎉 All questions completed!
                </h2>

                <p>
                    You have completed all
                    questions matching the
                    current filters.
                </p>

                <button
                    class="next"
                    onclick="resetProgress()">
                    Reset Progress
                </button>

            </div>
        `;

        return;
    }


    const q = list[i];


    // Question HTML

    quiz.innerHTML = `
        <article class="card">

            <div class="meta">

                <span class="tag">
                    Day ${q.day}
                </span>

                <span class="tag">
                    ${q.topic}
                </span>

                <span class="tag">
                    ${q.difficulty}
                </span>

            </div>


            <div class="question">

                ${i + 1}.
                ${q.question}

            </div>


            <div id="opts"></div>


            <div id="fb"></div>

        </article>
    `;


    // Create answer buttons

    q.options.forEach((x, n) => {

        const button =
            document.createElement("button");

        button.className =
            "option";

        button.textContent =
            String.fromCharCode(65 + n)
            + ". "
            + x;

        button.onclick =
            () => answer(n);

        document
            .querySelector("#opts")
            .appendChild(button);

    });

}

// --------------------------------------------------
// Answer Question
// --------------------------------------------------

function answer(n) {

    // Prevent multiple answers

    if (answered) {
        return;
    }

    answered = true;

    const q = list[i];

    const buttons = [
        ...document.querySelectorAll(".option")
    ];


    // Disable all answer buttons

    buttons.forEach((button, k) => {

        button.disabled = true;

        if (k === q.answer) {
            button.classList.add("correct");
        }

    });


    // Check answer

    if (n === q.answer) {

        score++;

    } else {

        buttons[n].classList.add("wrong");

    }


    // Save question as completed

    saveCompletedQuestion(q.id);


    // Feedback

    document.querySelector("#fb").className =
        "feedback";


    document.querySelector("#fb").innerHTML = `

        <b>
            ${
                n === q.answer
                    ? "✅ Correct"
                    : "❌ Review this"
            }
        </b>


        <p>
            ${q.explanation}
        </p>


        <button
            class="next"
            onclick="next()">

            Next question

        </button>

    `;


    scoreEl.textContent =
        `Score: ${score}`;

}

// --------------------------------------------------
// Next Question
// --------------------------------------------------

function next() {

    if (i < list.length - 1) {

        i++;

        render();

    } else {

        quiz.innerHTML = `

            <div class="card">

                <h2>
                    Quiz complete 🎉
                </h2>

                <p>
                    Your score:
                    <b>
                        ${score}/${list.length}
                    </b>
                </p>


                <button
                    class="next"
                    onclick="location.reload()">

                    Continue

                </button>

            </div>

        `;

    }

}

// --------------------------------------------------
// Apply Filters
// --------------------------------------------------

function apply() {

    score = 0;

    buildQuestionList();

    render();

}

// --------------------------------------------------
// Reset Progress
// --------------------------------------------------

function resetProgress() {

    const confirmation =
        confirm(
            "Reset all completed questions?"
        );

    if (!confirmation) {
        return;
    }

    clearCompletedQuestions();

    score = 0;

    buildQuestionList();

    render();

}

// --------------------------------------------------
// Filter Events
// --------------------------------------------------

topic.onchange = apply;

difficulty.onchange = apply;


// --------------------------------------------------
// Reset Button
// --------------------------------------------------

resetButton.onclick = () => {

    resetProgress();

};


// --------------------------------------------------
// Dark Mode
// --------------------------------------------------

themeButton.onclick = () => {

    document.body.classList.toggle("dark");

};


// --------------------------------------------------
// Application Startup
// --------------------------------------------------

filters();

buildQuestionList();

render();