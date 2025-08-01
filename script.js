const questions = [
  {
    question: "What is the capital of India?",
    choices: ["New Delhi", "Mumbai", "Chennai", "Kolkata"],
    answer: "New Delhi"
  },
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Earth", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "What does HTML stand for?",
    choices: ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyper Text Making Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "What is the result of 3 + 2 * 2?",
    choices: ["7", "10", "8", "9"],
    answer: "7"
  },
  {
    question: "Which language is used for web apps?",
    choices: ["PHP", "Python", "JavaScript", "All of the above"],
    answer: "All of the above"
  },
  {
  question: "Which of the following are frontend technologies?",
  choices: ["HTML", "CSS", "JavaScript", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which languages can be used for backend development?",
  choices: ["Python", "Node.js", "PHP", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which of the following are programming languages?",
  choices: ["C++", "Python", "Java", "All of the above"],
  answer: "All of the above"
},
{
  question: "What can JavaScript do on a webpage?",
  choices: ["Update content", "Validate forms", "Handle events", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which of the following are NoSQL databases?",
  choices: ["MongoDB", "Firebase", "CouchDB", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which of these are popular JavaScript frameworks/libraries?",
  choices: ["React", "Angular", "Vue", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which can be used to create REST APIs?",
  choices: ["Django", "Express.js", "Flask", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which of the following are commonly used in web hosting?",
  choices: ["Heroku", "Netlify", "GitHub Pages", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which of these tools are used for version control?",
  choices: ["Git", "GitHub", "Bitbucket", "All of the above"],
  answer: "All of the above"
},
{
  question: "Which of the following can store data in a web app?",
  choices: ["LocalStorage", "SessionStorage", "Cookies", "All of the above"],
  answer: "All of the above"
}
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  const current = questions[currentQuestionIndex];
  $("#question").text(`Q${currentQuestionIndex + 1}: ${current.question}`);
  $("#choices").empty();
  $("#nextBtn").hide();
  answered = false;

  current.choices.forEach(choice => {
    const btn = $("<button>")
      .addClass("choice-btn")
      .text(choice)
      .click(() => handleAnswer(btn, choice));
    $("#choices").append(btn);
  });
}

function handleAnswer(button, selected) {
  if (answered) return;
  answered = true;

  const correct = questions[currentQuestionIndex].answer;

  $(".choice-btn").each(function () {
    if ($(this).text() === correct) {
      $(this).addClass("correct");
    } else {
      $(this).addClass("wrong");
    }
    $(this).prop("disabled", true);
  });

  if (selected === correct) {
    score++;
  }

  $("#nextBtn").show();
}

$("#nextBtn").click(() => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  $("#question").hide();
  $("#choices").hide();
  $("#nextBtn").hide();
  $("#score").text(score);
  $("#total").text(questions.length);
  $("#score-container").show();
}

$("#restartBtn").click(() => {
  currentQuestionIndex = 0;
  score = 0;
  $("#score-container").hide();
  $("#question").show();
  $("#choices").show();
  loadQuestion();
});

$(document).ready(loadQuestion);
