import { renderWords, updateWords } from "./words.js";
import { renderCursor, updateScroll } from "./cursor.js";
import { handleKey } from "./typing.js";
import { state, resetStates } from "./states.js";
import { startTimer, stopTimer, renderTimer, getElapsedTime } from "./timer.js";
import { calculateWPM, calculateAccuracy, calculateConsistency } from "./results.js";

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

  const wpm = calculateWPM();
  const accuracy = calculateAccuracy();
  const consistency = calculateConsistency();

  console.table({
    duration: state.duration,
    totalKeys: state.totalKeys,
    correctKeys: state.correctKeys,
    mistakes: state.totalKeys - state.correctKeys,
    wpm: wpm,
    accuracy: accuracy + "%",
    consistency: consistency + "%"
  });

  console.log("Intervals:", state.intervals);
}

function resetTest() {
  stopTimer();
  resetStates();

  document.body.classList.remove("running");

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
    updateWords(previousIndex);
  }

  updateWords(state.wordIndex);
  updateScroll();
  renderCursor();
});

window.addEventListener("resize", () => {
  (updateScroll(), updateCursor());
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
