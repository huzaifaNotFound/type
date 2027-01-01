import { state } from "./states.js";

const timer = document.getElementById("timer");

let timerId;
let startTime;

export function renderTimer(){
    timer.textContent = `${state.timeLeft}s` 
}

export function startTimer(onFinish){
    stopTimer();

    startTime = performance.now();
    timerId = setInterval(()=>{
        const elapsed = (performance.now() - startTime) / 1000

        const remaining = Math.ceil(state.duration - elapsed)
        state.timeLeft = Math.max(0, remaining);

        renderTimer()

        if (state.timeLeft === 0 ){
            stopTimer()
            onFinish()
        }
    }, 100)
}

export function getElapsedTime() {
  return performance.now() - startTime;
}

export function stopTimer() {
  clearInterval(timerId);
}