const quizData = [
  {
    question: "What is the capital of India?",
    a: "Mumbai",
    b: "New Delhi",
    c: "Kolkata",
    d: "Chennai",
    correct: "b"
  },
  {
    question: "Which language runs in a web browser?",
    a: "Java",
    b: "C",
    c: "Python",
    d: "JavaScript",
    correct: "d"
  },
  {
    question: "What does HTML stand for?",
    a: "Hypertext Markup Language",
    b: "Hyperlinks Text Mark Language",
    c: "Home Tool Markup Language",
    d: "Hyper Tech Markup Language",
    correct: "a"
  }
];

const quiz = document.getElementById("quiz");
const answerEls = document.querySelectorAll(".answer");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");
const timerEl = document.getElementById("timer");
const scoreInfo = document.getElementById("score-info");
const progressBar = document.getElementById("progress-bar");

let currentQuiz = 0;
let score = 0;
let time = 10;
let timerInterval;

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;

  updateProgressBar();
  scoreInfo.innerText = `Score: ${score}`;
  time = 10;
  startTimer();
}

function updateProgressBar() {
  const progress = ((currentQuiz) / quizData.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function startTimer() {
  clearInterval(timerInterval);
  timerEl.innerText = `⏱️ ${time}`;
  timerInterval = setInterval(() => {
    time--;
    timerEl.innerText = `⏱️ ${time}`;
    if (time === 0) {
      clearInterval(timerInterval);
      autoSubmit();
    }
  }, 1000);
}

function deselectAnswers() {
  answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
  let answer;
  answerEls.forEach(answerEl => {
    if (answerEl.checked) {
      answer = answerEl.id;
    }
  });
  return answer;
}

function autoSubmit() {
  submitAnswer(getSelected());
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (!answer) {
    alert("Please select an answer or wait for the timer.");
    return;
  }
  submitAnswer(answer);
});

function submitAnswer(answer) {
  clearInterval(timerInterval);
  if (answer === quizData[currentQuiz].correct) {
    score++;
  }

  currentQuiz++;

  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    progressBar.style.width = `100%`;
    quiz.innerHTML = `
      <h2>🎉 You scored ${score} out of ${quizData.length}</h2>
      <button onclick="location.reload()">Restart</button>
    `;
  }
}

loadQuiz();
