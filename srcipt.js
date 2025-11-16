// ---- CONFIG: define questions here ----
const QUESTIONS = [
  {
    question: "Which HTML tag is used to include JavaScript code?",
    options: ["<script>", "<javascript>", "<js>", "<code>"],
    correctIndex: 0,
  },
  {
    question: "Which method converts a JSON string into a JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.toObject()",
      "JSON.decode()",
    ],
    correctIndex: 1,
  },
  {
    question: "Which operator is used to compare both value and type?",
    options: ["==", "=", "===", "!="],
    correctIndex: 2,
  },
  {
    question: "What will console.log(typeof NaN) print?",
    options: ['"number"', '"NaN"', '"undefined"', '"object"'],
    correctIndex: 0,
  },
  {
    question:
      "Which array method creates a new array with the results of calling a provided function on every element?",
    options: ["forEach()", "map()", "filter()", "reduce()"],
    correctIndex: 1,
  },
];
// ----------------------------------------

// State
let state = {
  questions: [], // will be a copy
  current: 0,
  answers: [], // store selected index or null
  score: 0,
};

// DOM
const qTotalEl = document.getElementById("qTotal");
const qIndexEl = document.getElementById("qIndex");
const progressBar = document.getElementById("progressBar");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const scoreLive = document.getElementById("scoreLive");
const quizArea = document.getElementById("quizArea");
const resultArea = document.getElementById("resultArea");
const finalScore = document.getElementById("finalScore");
const percentEl = document.getElementById("percent");
const finalMsg = document.getElementById("finalMsg");
const restartBtn = document.getElementById("restartBtn");

// Initialize quiz
function initQuiz() {
  // Copy questions so we don't mutate the original
  state.questions = QUESTIONS.map((q) => ({ ...q }));
  state.current = 0;
  state.answers = Array(state.questions.length).fill(null);
  state.score = 0;

  qTotalEl.textContent = state.questions.length;
  renderQuestion();
  updateProgress();
  resultArea.hidden = true;
  quizArea.hidden = false;
}

function renderQuestion() {
  const q = state.questions[state.current];
  qIndexEl.textContent = state.current + 1;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.setAttribute("role", "listitem");
    // btn.innerHTML = opt;
    btn.textContent = opt;
    if (state.answers[state.current] === idx) btn.classList.add("selected");

    btn.addEventListener("click", () => selectOption(idx, btn));
    optionsEl.appendChild(btn);
  });

  // toggle previous/next
  prevBtn.disabled = state.current === 0;
  nextBtn.textContent =
    state.current === state.questions.length - 1 ? "Finish" : "Next ▶";

  // update live score text
  scoreLive.textContent = `Score: ${state.score}`;
}

function selectOption(idx, btn) {
  // save answer
  const prevSelected = state.answers[state.current];
  if (prevSelected !== null) {
    // if changing answer, adjust score accordingly
    if (prevSelected === state.questions[state.current].correctIndex)
      state.score--;
  }

  state.answers[state.current] = idx;
  // update visual selection
  Array.from(optionsEl.children).forEach((c, i) =>
    c.classList.toggle("selected", i === idx)
  );

  // update score (add if correct)
  if (idx === state.questions[state.current].correctIndex) state.score++;
  scoreLive.textContent = `Score: ${state.score}`;
}

function updateProgress() {
  const pct = Math.round(((state.current+1) / state.questions.length) * 100);
  progressBar.style.width = `${pct}%`;
}

prevBtn.addEventListener("click", () => {
  if (state.current === 0) return;
  state.current--;
  renderQuestion();
  updateProgress();
});

nextBtn.addEventListener("click", () => {
  // If no answer selected on this question, allow moving on but answer remains null
  if (state.current < state.questions.length - 1) {
    state.current++;
    renderQuestion();
    updateProgress();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  // compute final score in case user changed answers
  const totalCorrect = state.answers.reduce((acc, ans, i) => {
    if (ans === state.questions[i].correctIndex) return acc + 1;
    return acc;
  }, 0);

  state.score = totalCorrect;

  quizArea.hidden = true;
  resultArea.hidden = false;
  finalScore.textContent = `Score: ${state.score} / ${state.questions.length}`;
  const percent = Math.round((state.score / state.questions.length) * 100);
  percentEl.textContent = `${percent}%`;

  if (percent === 100) finalMsg.textContent = "Perfect — Well done!";
  else if (percent >= 80) finalMsg.textContent = "Great job!";
  else if (percent >= 50) finalMsg.textContent = "Not bad — keep practising.";
  else finalMsg.textContent = "Needs improvement — try again.";
}

restartBtn.addEventListener("click", initQuiz);

// start
initQuiz();
