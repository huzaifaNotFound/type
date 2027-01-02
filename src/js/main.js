import { renderWords, updateWords, appendWords } from "./words.js";
import { renderCursor, updateScroll } from "./cursor.js";
import { handleKey } from "./typing.js";
import { state, resetStates } from "./states.js";
import { startTimer, stopTimer, pauseTimer, resumeTimer, renderTimer, getElapsedTime } from "./timer.js";
import { displayResults } from "./results.js";

const testScreen = document.getElementById("testScreen")
const resultScreen = document.getElementById("resultScreen")
const restartBtn = document.getElementById("restartBtn")
const hint = document.getElementById("hint");

function hideUI(){
  document.body.classList.add("running", "hide-mouse")
}

function showUI(){
  document.body.classList.remove("running", "hide-mouse")
}

function startTest() {
  state.status = "running";
  state.intervals = new Array(state.duration / 3).fill(0);
  startTimer(finishTest);
}

function pauseTest(){
  if (state.status !== "running") return

  pauseTimer()

  if (state.timeLeft === 0){
    finishTest()
    return
  }

  state.status = 'paused'

  hint.textContent = "Continue typing to resume";
  showUI()
}

function resumeTest(){
  state.status = "running"
  resumeTimer(finishTest)
}

function resetTest() {
  stopTimer();
  resetStates();

  hint.textContent = "Start typing to begin";
  showUI();
  resultScreen.classList.add("hidden");
  testScreen.classList.remove("hidden");

  renderWords();
  updateScroll();
  renderCursor();
  renderTimer();
}

function finishTest() {
  stopTimer();

  state.status = "finished";
  state.timeLeft = 0;

  renderTimer();

  showUI();
  testScreen.classList.add("hidden")
  resultScreen.classList.remove("hidden")
  
  displayResults()  
}


resetTest();

//listener
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (e.ctrlKey || e.altKey || e.metaKey) return;
  //restart
  if (key == "Escape") {
    resetTest();
    return;
  }
  if (state.status === "finished") return;
  if (key.length !== 1 && key !== "Backspace") return;

  e.preventDefault();

  if (state.status === "ready") {
    if (key === " " || key === "Backspace") return;

    startTest();
  } else if(state.status === "paused"){
    resumeTest()
  }
  hideUI()

  const elapsed = getElapsedTime();

  if (elapsed >= state.duration * 1000) {
    finishTest();
    return;
  }

  const previousIndex = state.wordIndex;
  const previousTotalKeys = state.totalKeys;

  handleKey(key);

  if (state.totalKeys > previousTotalKeys) {
    const intervalIndex = Math.floor(elapsed / 3000);

    state.intervals[intervalIndex]++;
  }

  if (previousIndex !== state.wordIndex) {
    const remainingWords = state.words.length - state.wordIndex

    if (remainingWords < 60 ){
      appendWords()
    }
    updateWords(previousIndex)
  }

  updateWords(state.wordIndex);
  updateScroll();
  renderCursor();
});

window.addEventListener("mousemove", pauseTest);
window.addEventListener("blur", pauseTest);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseTest();
});

window.addEventListener("resize", () => {
  if (state.status === "finished") return;

  updateScroll();
  renderCursor();
});

const buttons = document.querySelectorAll("#toolbar button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (state.status !== "ready") return;

    state.duration = Number(button.dataset.time);
    state.timeLeft = state.duration;

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn === button);
    });

    renderTimer();
    button.blur();
  });
});

restartBtn.addEventListener("click", resetTest);
