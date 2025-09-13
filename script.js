let currentQuestion = 0;
let score = 0;
let wrongQuestions = [];
let time = 30;
let timerInterval;

const questionText = document.getElementById('question-text');
const optionsDiv = document.getElementById('options');
const scoreBoard = document.getElementById('score-board');
const timeEl = document.getElementById('time');
const playAgainBtn = document.getElementById('play-again');

playAgainBtn.style.display = 'none';

function startTimer() {
  clearInterval(timerInterval);
  time = 30;
  timeEl.textContent = time;
  timerInterval = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if(time <= 0){
      clearInterval(timerInterval);
      autoNext();
    }
  }, 1000);
}

function showQuestion() {
  if(currentQuestion >= questions.length){
    endQuiz();
    return;
  }

  startTimer();

  const q = questions[currentQuestion];
  questionText.textContent = q.question;

  optionsDiv.innerHTML = '';
  q.options.forEach(option => {
    const button = document.createElement('button');
    button.classList.add('btn', 'btn-outline-primary', 'btn-option');
    button.textContent = option;
    button.addEventListener('click', () => selectAnswer(option, button));
    optionsDiv.appendChild(button);
  });
}

function selectAnswer(selected, button) {
  clearInterval(timerInterval);
  const correct = questions[currentQuestion].answer;

  const allButtons = document.querySelectorAll('.btn-option');
  allButtons.forEach(btn => btn.disabled = true);

  if(selected === correct){
    score++;
    button.classList.add('btn-correct');
  } else {
    button.classList.add('btn-wrong');
    wrongQuestions.push({
      index: currentQuestion,
      question: questions[currentQuestion].question,
      selected: selected,
      correct: correct
    });

    allButtons.forEach(btn => {
      if(btn.textContent === correct){
        btn.classList.add('btn-correct');
      }
    });
  }

  setTimeout(() => {
    currentQuestion++;
    showQuestion();
  }, 1000);
}


function autoNext(){
  const correct = questions[currentQuestion].answer;
  const allButtons = document.querySelectorAll('.btn-option');
  allButtons.forEach(btn => btn.disabled = true);
  
  wrongQuestions.push({
    index: currentQuestion,
    question: questions[currentQuestion].question,
    selected: "No Answer",
    correct: correct
  });

  allButtons.forEach(btn => {
    if(btn.textContent === correct){
      btn.classList.add('btn-correct');
    }
  });

  setTimeout(() => {
    currentQuestion++;
    showQuestion();
  }, 1000);
}

function endQuiz(){
  clearInterval(timerInterval);
  questionText.textContent = "Quiz Finished!";
  optionsDiv.innerHTML = '';

  scoreBoard.innerHTML = `<h4>Your Score: ${score} / ${questions.length}</h4>`;

  

  playAgainBtn.style.display = 'inline-block';
}

playAgainBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  wrongQuestions = [];
  playAgainBtn.style.display = 'none';
  scoreBoard.innerHTML = '';
  showQuestion();
});


showQuestion();
