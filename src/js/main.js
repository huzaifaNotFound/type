import { renderWords, updateWords } from "./words.js";
import { renderCursor, updateScroll } from "./cursor.js";
import { handleKey } from "./typing.js";
import { state } from "./states.js";

renderWords();
updateScroll()
renderCursor();
  
document.addEventListener("keydown", (e)=>{
    const key = e.key

    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (key.length !== 1 && key !== "Backspace") return;

    e.preventDefault();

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