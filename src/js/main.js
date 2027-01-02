import { renderWords, updateWords, appendWords } from "./words.js";
import { renderCursor, updateScroll } from "./cursor.js";
import { handleKey } from "./typing.js";
import { state, resetStates } from "./states.js";
import { startTimer, stopTimer, renderTimer, getElapsedTime } from "./timer.js";
import { displayResults } from "./results.js";

const testScreen = document.getElementById("testScreen")
const resultScreen = document.getElementById("resultScreen")
const restartBtn = document.getElementById("restartBtn")

function startTest() {
  state.status = "running";
  state.intervals = new Array(state.duration / 3).fill(0);
  document.body.classList.add("running");
  startTimer(finishTest);
}

function finishTest() {
  stopTimer();

  state.status = "finished";
  state.timeLeft = 0;

  renderTimer();

  document.body.classList.remove("running")
  testScreen.classList.add("hidden")
  resultScreen.classList.remove("hidden")
  
  displayResults()
  restartBtn.focus()
}

function resetTest() {
  stopTimer();
  resetStates();

  document.body.classList.remove("running");
  resultScreen.classList.add("hidden");
  testScreen.classList.remove("hidden");

  renderWords();
  updateScroll();
  renderCursor();
  renderTimer();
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
  }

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
