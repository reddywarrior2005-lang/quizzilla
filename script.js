

const quizzes = {
    personality: {
        title: "Discover Your Personality",
        questions: [
            {
                question: "What do you enjoy doing on weekends?",
                answers: [
                    { text: "Going out with friends 🎉", type: "social" },
                    { text: "Reading or learning 📚", type: "smart" },
                    { text: "Relaxing at home 🛋️", type: "calm" },
                    { text: "Trying something adventurous 🚀", type: "adventure" }
                ]
            },
            {
                question: "How do you handle a difficult problem?",
                answers: [
                    { text: "Discuss it with others", type: "social" },
                    { text: "Think carefully and plan", type: "smart" },
                    { text: "Stay calm and take my time", type: "calm" },
                    { text: "Try a bold new solution", type: "adventure" }
                ]
            },
            {
                question: "Which word describes you best?",
                answers: [
                    { text: "Friendly 😊", type: "social" },
                    { text: "Curious 🧠", type: "smart" },
                    { text: "Peaceful 🌿", type: "calm" },
                    { text: "Fearless 🔥", type: "adventure" }
                ]
            }
        ]
    },

    superpower: {
        title: "Discover Your Hidden Superpower",
        questions: [
            {
                question: "What are you best at?",
                answers: [
                    { text: "Making people smile 😊", type: "social" },
                    { text: "Solving difficult problems 🧠", type: "smart" },
                    { text: "Helping people feel better 💚", type: "calm" },
                    { text: "Taking on challenges 🔥", type: "adventure" }
                ]
            },
            {
                question: "What would you choose?",
                answers: [
                    { text: "The power to inspire others", type: "social" },
                    { text: "Super intelligence", type: "smart" },
                    { text: "The power to heal", type: "calm" },
                    { text: "Super strength", type: "adventure" }
                ]
            },
            {
                question: "What motivates you?",
                answers: [
                    { text: "My friends and family", type: "social" },
                    { text: "Knowledge and discovery", type: "smart" },
                    { text: "Peace and happiness", type: "calm" },
                    { text: "Adventure and success", type: "adventure" }
                ]
            }
        ]
    },

    love: {
        title: "Discover Your Love Personality",
        questions: [
            {
                question: "How do you show someone you care?",
                answers: [
                    { text: "Spending quality time together", type: "social" },
                    { text: "Giving thoughtful advice", type: "smart" },
                    { text: "Being caring and supportive", type: "calm" },
                    { text: "Planning exciting experiences", type: "adventure" }
                ]
            },
            {
                question: "What matters most in a relationship?",
                answers: [
                    { text: "Fun conversations", type: "social" },
                    { text: "Understanding each other", type: "smart" },
                    { text: "Trust and peace", type: "calm" },
                    { text: "Trying new things together", type: "adventure" }
                ]
            },
            {
                question: "Choose your ideal date.",
                answers: [
                    { text: "A fun party 🎉", type: "social" },
                    { text: "A deep conversation ☕", type: "smart" },
                    { text: "A peaceful evening 🌙", type: "calm" },
                    { text: "An exciting trip ✈️", type: "adventure" }
                ]
            }
        ]
    },

    friendship: {
        title: "What Type of Friend Are You?",
        questions: [
            {
                question: "Your friend feels sad. What do you do?",
                answers: [
                    { text: "Cheer them up with jokes 😂", type: "social" },
                    { text: "Help them find a solution 🧠", type: "smart" },
                    { text: "Listen patiently 💚", type: "calm" },
                    { text: "Take them somewhere fun 🚀", type: "adventure" }
                ]
            },
            {
                question: "What is your role in a friend group?",
                answers: [
                    { text: "The entertainer 🎉", type: "social" },
                    { text: "The problem solver 🧩", type: "smart" },
                    { text: "The peaceful one 🌿", type: "calm" },
                    { text: "The adventure planner 🔥", type: "adventure" }
                ]
            },
            {
                question: "What makes friendship special?",
                answers: [
                    { text: "Laughing together", type: "social" },
                    { text: "Learning from each other", type: "smart" },
                    { text: "Being there for each other", type: "calm" },
                    { text: "Making unforgettable memories", type: "adventure" }
                ]
            }
        ]
    }
};

let currentQuiz = null;
let currentQuestion = 0;
let scores = {};

function startQuiz(type) {
    currentQuiz = quizzes[type];

    if (!currentQuiz) {
        alert("This quiz is coming soon!");
        return;
    }

    currentQuestion = 0;
    scores = {
        social: 0,
        smart: 0,
        calm: 0,
        adventure: 0
    };

    document.getElementById("quiz-area").style.display = "block";
    document.getElementById("quiz-area").scrollIntoView({
        behavior: "smooth"
    });

    showQuestion();
}

function showQuestion() {
    const question = currentQuiz.questions[currentQuestion];

    let html = `
        <h2>${currentQuiz.title}</h2>
        <p class="progress">
            Question ${currentQuestion + 1} of ${currentQuiz.questions.length}
        </p>

        <h3>${question.question}</h3>

        <div class="answer-list">
    `;

    question.answers.forEach(answer => {
        html += `
            <button class="answer-btn"
                onclick="selectAnswer('${answer.type}')">
                ${answer.text}
            </button>
        `;
    });

    html += `</div>`;

    document.getElementById("quiz-area").innerHTML = html;
}

function selectAnswer(type) {
    scores[type]++;

    currentQuestion++;

    if (currentQuestion < currentQuiz.questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const resultTypes = {
        social: {
            title: "The Social Butterfly 🦋",
            description: "You are friendly, energetic and love connecting with people!"
        },
        smart: {
            title: "The Deep Thinker 🧠",
            description: "You are curious, thoughtful and always eager to learn!"
        },
        calm: {
            title: "The Peaceful Soul 🌿",
            description: "You are relaxed, patient and bring calmness wherever you go!"
        },
        adventure: {
            title: "The Fearless Explorer 🚀",
            description: "You are bold, adventurous and always ready for something new!"
        }
    };

    let winner = "social";

    for (const type in scores) {
        if (scores[type] > scores[winner]) {
            winner = type;
        }
    }

    const result = resultTypes[winner];

    document.getElementById("quiz-area").innerHTML = `
        <div class="result">
            <h2>Your Result Is...</h2>
            <h1>${result.title}</h1>
            <p>${result.description}</p>

            <button class="answer-btn" onclick="startQuiz('personality')">
                Try Again 🔄
            </button>

            <button class="answer-btn" onclick="shareResult('${result.title}')">
                Share Result 📲
            </button>
        </div>
    `;
}

function shareResult(result) {
    const text = `My QuizZilla personality result is ${result}! Discover yours too!`;

    if (navigator.share) {
        navigator.share({ title: "My QuizZilla Result", text })
            .catch(() => {});
    } else {
        navigator.clipboard.writeText(text);
        alert("Result copied! Share it with your friends.");
    }
}
