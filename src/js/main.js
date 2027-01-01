import { renderWords, updateWords } from "./words.js";
import { renderCursor, updateScroll } from "./cursor.js";
import { handleKey } from "./typing.js";
import { state, resetStates } from "./states.js";
import { startTimer, stopTimer, renderTimer, getElapsedTime } from "./timer.js";


function startTest(){
    state.status = "running";
    document.body.classList.add("running")
    startTimer(finishTest)
}

function finishTest(){
    stopTimer()
    state.status = "finished"
    state.timeLeft = 0
    renderTimer()
    console.log("Test finished")
}

function resetTest(){
    stopTimer()
    resetStates()
    
    document.body.classList.remove("running")
    
    renderWords()
    updateScroll()
    renderCursor()
    renderTimer()
}

resetTest()

document.addEventListener("keydown", (e)=>{
    const key = e.key

    if (e.ctrlKey || e.altKey || e.metaKey) return;
    //restrat
    if (key == "Escape"){
        resetTest()
        return;
    }
    if (state.status === "finished") return;
    if (key.length !== 1 && key !== "Backspace") return;
    
    e.preventDefault();
    
    if (state.status === "ready"){
        if (key === " " || key === "Backspace") return

        startTest()
    }

    if (getElapsedTime() >= state.duration *1000){
        finishTest()
        return
    }


    const previousIndex = state.wordIndex;
    handleKey(key);
    
    if(previousIndex !== state.wordIndex){
        updateWords(previousIndex);
    }
    
    updateWords(state.wordIndex);
    updateScroll()
    renderCursor();
})

window.addEventListener("resize", ()=>{
    updateScroll,
    updateCursor()
})


const buttons = document.querySelectorAll("#toolbar button")

buttons.forEach(button =>{
    button.addEventListener("click", ()=>{
        if (state.status !== "ready") return;

        state.duration = Number(buttons.dataset.time)
        state.timeLeft = state.duration

        button.forEach(btn =>{
            btn.setAttribute("aria-pressed", btn === button)
        })

        renderTimer()
        button.blur()
    })
})