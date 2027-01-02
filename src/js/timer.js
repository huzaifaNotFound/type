import { state } from "./states.js";

const timer = document.getElementById("timer");

let timerId;
let startTime;
let elapsedBeforePause = 0

export function renderTimer(){
    timer.textContent = `${state.timeLeft}s` 
}

export function startTimer(onFinish){
    elapsedBeforePause = 0
    resumeTimer(onFinish)
}

export function resumeTimer(onFinish){
    stopTimer()

    startTime = performance.now()
    timerId = setInterval(() =>{
        const elapsed = getElapsedTime()/1000
        const remaining = Math.ceil(state.duration - elapsed)

        state.timeLeft = Math.max(0, remaining)

        renderTimer()
        if (state.timeLeft === 0 ){
            stopTimer()
            onFinish()
        }
    },100)
}

export function pauseTimer(){
    elapsedBeforePause = getElapsedTime()
    stopTimer()

    state.timeLeft = Math.max(
        0, Math.ceil(state.duration - elapsedBeforePause/1000))

    renderTimer()
}

export function getElapsedTime() {
  if (timerId == null) return elapsedBeforePause;

  return elapsedBeforePause + (performance.now() - startTime);
}

export function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}