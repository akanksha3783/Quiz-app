const questionBank = [

/* ----------- PROGRAMMING ----------- */
{ question: "What does HTML stand for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Tool Multi Language","None"], answer: 0 },
{ question: "Which language is used for styling?", options: ["HTML","CSS","Python","C++"], answer: 1 },
{ question: "Which is a JavaScript framework?", options: ["React","Django","Flask","Laravel"], answer: 0 },
{ question: "Which is not a programming language?", options: ["Java","Python","HTML","C++"], answer: 2 },
{ question: "CSS stands for?", options: ["Cascading Style Sheets","Creative Style System","Computer Style Sheet","None"], answer: 0 },
{ question: "Who developed Java?", options: ["Microsoft","Sun Microsystems","Google","Apple"], answer: 1 },
{ question: "Which is a database?", options: ["MySQL","HTML","CSS","Java"], answer: 0 },
{ question: "Which keyword is used in Java?", options: ["class","define","func","var"], answer: 0 },
{ question: "Which is frontend language?", options: ["Java","Python","HTML","C++"], answer: 2 },
{ question: "Which symbol is used for comments in C?", options: ["//","##","<!-- -->","**"], answer: 0 },
{ question: "Which language is used for AI?", options: ["Python","HTML","CSS","C"], answer: 0 },
{ question: "What is output of 2+2 in JS?", options: ["4","22","Error","None"], answer: 0 },
{ question: "Which company developed C language?", options: ["Bell Labs","Google","Microsoft","IBM"], answer: 0 },
{ question: "Which is backend language?", options: ["HTML","CSS","Java","Bootstrap"], answer: 2 },
{ question: "Which is not DBMS?", options: ["Oracle","MySQL","HTML","MongoDB"], answer: 2 },

/* ----------- GK ----------- */
{ question: "Capital of India?", options: ["Mumbai","Delhi","Kolkata","Chennai"], answer: 1 },
{ question: "National animal of India?", options: ["Lion","Tiger","Elephant","Leopard"], answer: 1 },
{ question: "National bird of India?", options: ["Peacock","Sparrow","Crow","Eagle"], answer: 0 },
{ question: "Currency of India?", options: ["Dollar","Rupee","Euro","Yen"], answer: 1 },
{ question: "Largest planet?", options: ["Earth","Mars","Jupiter","Saturn"], answer: 2 },
{ question: "Smallest planet?", options: ["Mercury","Mars","Venus","Earth"], answer: 0 },
{ question: "Sun rises in?", options: ["West","North","East","South"], answer: 2 },
{ question: "Water formula?", options: ["H2O","CO2","O2","NaCl"], answer: 0 },
{ question: "Fastest animal?", options: ["Lion","Tiger","Cheetah","Dog"], answer: 2 },
{ question: "Largest ocean?", options: ["Atlantic","Indian","Pacific","Arctic"], answer: 2 },
{ question: "Which gas we breathe?", options: ["CO2","Oxygen","Nitrogen","Hydrogen"], answer: 1 },
{ question: "Which is a continent?", options: ["India","Asia","USA","UK"], answer: 1 },
{ question: "How many states in India?", options: ["28","29","30","27"], answer: 0 },
{ question: "Red planet?", options: ["Earth","Mars","Venus","Jupiter"], answer: 1 },
{ question: "Largest country?", options: ["USA","China","Russia","India"], answer: 2 },

/* ----------- CURRENT AFFAIRS / GENERAL ----------- */
{ question: "Prime Minister of India?", options: ["Rahul Gandhi","Narendra Modi","Amit Shah","None"], answer: 1 },
{ question: "President of India (2024)?", options: ["Ram Nath Kovind","Droupadi Murmu","Modi","None"], answer: 1 },
{ question: "G20 summit is related to?", options: ["Sports","Economy","Movies","Music"], answer: 1 },
{ question: "ISRO belongs to?", options: ["India","USA","China","Russia"], answer: 0 },
{ question: "Currency of USA?", options: ["Dollar","Euro","Rupee","Yen"], answer: 0 },
{ question: "Google is a?", options: ["Browser","Search Engine","OS","App"], answer: 1 },
{ question: "Facebook is now called?", options: ["Meta","Insta","Google","X"], answer: 0 },
{ question: "Twitter is now called?", options: ["X","Meta","Threads","Chat"], answer: 0 },
{ question: "Olympics held every?", options: ["2 years","3 years","4 years","5 years"], answer: 2 },
{ question: "IPL is related to?", options: ["Football","Cricket","Hockey","Tennis"], answer: 1 },

/* ----------- EXTRA MIX ----------- */
{ question: "Binary of 2?", options: ["10","11","01","00"], answer: 0 },
{ question: "HTML tag for link?", options: ["<a>","<link>","<href>","<url>"], answer: 0 },
{ question: "Which is OS?", options: ["Windows","HTML","CSS","JS"], answer: 0 },
{ question: "Shortcut copy?", options: ["Ctrl+C","Ctrl+V","Ctrl+X","Ctrl+Z"], answer: 0 },
{ question: "Shortcut paste?", options: ["Ctrl+C","Ctrl+V","Ctrl+X","Ctrl+Z"], answer: 1 },
{ question: "RAM is?", options: ["Memory","CPU","Disk","Input"], answer: 0 },
{ question: "Brain of computer?", options: ["CPU","RAM","Disk","Mouse"], answer: 0 },
{ question: "Input device?", options: ["Keyboard","Monitor","Speaker","Printer"], answer: 0 },
{ question: "Output device?", options: ["Monitor","Keyboard","Mouse","Scanner"], answer: 0 },
{ question: "Which is cloud platform?", options: ["AWS","HTML","CSS","C"], answer: 0 },

/* ----------- MORE QUESTIONS ----------- */
{ question: "HTTP stands for?", options: ["Hyper Text Transfer Protocol","High Transfer","Hyper Tool","None"], answer: 0 },
{ question: "Full form of CPU?", options: ["Central Processing Unit","Control Unit","Central Power Unit","None"], answer: 0 },
{ question: "Which is not browser?", options: ["Chrome","Firefox","Python","Edge"], answer: 2 },
{ question: "Which is version control?", options: ["Git","HTML","CSS","JS"], answer: 0 },
{ question: "Which is AI tool?", options: ["ChatGPT","HTML","CSS","C"], answer: 0 },
{ question: "1 byte = ?", options: ["8 bits","4 bits","16 bits","2 bits"], answer: 0 },
{ question: "Which is mobile OS?", options: ["Android","HTML","CSS","Python"], answer: 0 },
{ question: "Which is programming paradigm?", options: ["OOP","HTML","CSS","XML"], answer: 0 },
{ question: "Which is loop?", options: ["for","if","switch","case"], answer: 0 },
{ question: "Which is conditional?", options: ["if","for","while","loop"], answer: 0 }

];


// 🔀 SHUFFLE FUNCTION
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}


// 🎯 PICK RANDOM 10 QUESTIONS
let quizData = [];
shuffleArray(questionBank);
quizData = questionBank.slice(0, 10);


// ----------- YOUR ORIGINAL CODE (UNCHANGED) -----------

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let timer;
let timeLeft = 10;


const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const timerEl = document.getElementById("timer");
const resultDiv = document.getElementById("result");
const scoreEl = document.getElementById("score");
const finalMessage = document.getElementById("finalMessage");

function loadQuestion() {
    let q = quizData[currentQuestion];

    document.querySelector(".quiz-container").classList.add("fade");

    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";
    selectedOption = null;

    // 🔥 FIX: store option with correct flag
    let options = q.options.map((opt, i) => {
        return {
            text: opt,
            isCorrect: i === q.answer
        };
    });

    // shuffle options
    options.sort(() => Math.random() - 0.5);

    options.forEach(option => {
        let btn = document.createElement("button");
        btn.innerText = option.text;

        // store correct info in button
        btn.dataset.correct = option.isCorrect;

        btn.onclick = () => selectOption(btn);

        optionsEl.appendChild(btn);
    });

    updateProgress();
    startTimer();

    setTimeout(() => {
        document.querySelector(".quiz-container").classList.remove("fade");
    }, 500);
}

function selectOption(button) {
    if (selectedOption !== null) return;

    selectedOption = true;

    clearInterval(timer); // ⛔ stop timer immediately

    let buttons = optionsEl.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.classList.add("disabled");

        if (btn.dataset.correct === "true") {
            btn.classList.add("correct");
        }
    });

    if (button.dataset.correct !== "true") {
        button.classList.add("wrong");
    } else {
        score++;
    }

    // ⏱️ AUTO NEXT AFTER 2 SECONDS
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function updateProgress() {
    let progress = ((currentQuestion) / quizData.length) * 100;
    progressBar.style.width = progress + "%";
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 10;
    timerEl.innerText = "Time: " + timeLeft + "s";

    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = "Time: " + timeLeft + "s";

        if (timeLeft === 0) {
            clearInterval(timer);
            nextBtn.click();
        }
    }, 1000);
}

nextBtn.onclick = nextQuestion;

function showResult() {
    document.querySelector(".quiz-container").classList.add("hidden");
    resultDiv.classList.remove("hidden");

    let message = "";

    if (score >= 8) message = "Excellent 🎉";
    else if (score >= 5) message = "Good Job 👍";
    else message = "Keep Practicing 💪";

    finalMessage.innerText = message;
    scoreEl.innerText = score + " / " + quizData.length;
}

// 🚀 START
loadQuestion();