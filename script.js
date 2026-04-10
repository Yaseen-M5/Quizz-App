var questions = [
    {
        question: "What does HTML stand for?",
        option1: "Hyper Text Markup Language",
        option2: "Home Tool Markup Language",
        option3: "Hyperlinks and Text Markup Language",
        correctAnswer: "Hyper Text Markup Language",
    },
    {
        question: "Which HTML element is used for the largest heading?",
        option1: "<h6>",
        option2: "<h1>",
        option3: "<header>",
        correctAnswer: "<h1>",
    },
    {
        question: "What is the correct HTML element for inserting a line break?",
        option1: "<br>",
        option2: "<lb>",
        option3: "<break>",
        correctAnswer: "<br>",
    },
    {
        question: "Which attribute is used to provide an alternative text for an image?",
        option1: "alt",
        option2: "title",
        option3: "src",
        correctAnswer: "alt",
    },
    {
        question: "What is the correct way to make a checkbox in HTML?",
        option1: "<input type='checkbox'>",
        option2: "<checkbox>",
        option3: "<input type='box'>",
        correctAnswer: "<input type='checkbox'>",
    },
    {
        question: "Which HTML tag is used to create an unordered list?",
        option1: "<ul>",
        option2: "<ol>",
        option3: "<list>",
        correctAnswer: "<ul>",
    },
    {
        question: "What does the <title> element define?",
        option1: "The document's body",
        option2: "The document's title in the browser toolbar",
        option3: "The main heading",
        correctAnswer: "The document's title in the browser toolbar",
    },
    {
        question: "Which tag is used to define a hyperlink in HTML?",
        option1: "<link>",
        option2: "<href>",
        option3: "<a>",
        correctAnswer: "<a>",
    },
    {
        question: "What is the syntax for adding a background color in HTML?",
        option1: "<body bg='color'>",
        option2: "<body style='background-color: white;'>",
        option3: "<background color='color'>",
        correctAnswer: "<body style='background-color: white;'>",
    },
    {
        question: "How can you make text bold in HTML?",
        option1: "<strong>",
        option2: "<b>",
        option3: "Both <strong> and <b>",
        correctAnswer: "Both <strong> and <b>",
    },
];

var quesElement = document.getElementById("question");
var option1 = document.getElementById("option1");
var option2 = document.getElementById("option2");
var option3 = document.getElementById("option3");
var button = document.getElementById("btn");
var timerElement = document.getElementById("timer");
var progress = document.getElementById("progress");

var index = 0;
var score = 0;
var min = 1;
var sec = 10;
var interval;

function startTimer() {
    min = 1;
    sec = 10;
    clearInterval(interval);
    interval = setInterval(function() {
        timerElement.innerHTML = `${min < 10 ? '0' + min : min}:${sec < 10 ? '0' + sec : sec}`;
        sec--;
        if (sec < 0) {
            if (min > 0) {
                min--;
                sec = 59;
            } else {
                handleNext(); // Auto skip if time runs out
            }
        }
    }, 1000);
}

function renderQuestion() {
    if (index >= questions.length) {
        showResult();
        return;
    }

    // Update Progress
    var currentQ = index + 1;
    document.getElementById("current-q").innerText = currentQ;
    document.getElementById("total-q").innerText = questions.length;
    progress.style.width = (currentQ / questions.length) * 100 + "%";

    // Load Data
    var q = questions[index];
    quesElement.innerText = q.question;
    option1.innerText = q.option1;
    option2.innerText = q.option2;
    option3.innerText = q.option3;
    
    button.disabled = true;
    startTimer();
}

function handleNext() {
    var options = document.getElementsByName("answer");
    var selectedValue = null;

    // Check answer
    for (var i = 0; i < options.length; i++) {
        if (options[i].checked) {
            selectedValue = options[i].value;
            var userAnswer = questions[index][`option${selectedValue}`];
            if (userAnswer === questions[index].correctAnswer) {
                score++;
            }
            options[i].checked = false; // Reset for next
        }
    }

    index++;
    renderQuestion();
}

function enableBtn() {
    button.disabled = false;
}

function showResult() {
    clearInterval(interval);
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";
    var percentage = (score / questions.length) * 100;
    document.getElementById("score-text").innerText = `You scored ${score} out of ${questions.length} (${percentage}%)`;
}

// Initial Call
renderQuestion();