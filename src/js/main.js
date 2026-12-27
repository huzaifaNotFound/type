import { renderWords, updateWords } from "./words.js";
import { renderCursor } from "./cursor.js";
import { handleKey } from "./typing.js";
import { state } from "./states.js";

renderWords();
renderCursor();

document.addEventListener("keydown", (e)=>{
    const key = e.key

    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (key.length !== 1 && key !== "Backspace") return;

    e.preventDefault();

    handleKey(key);

    updateWords(state.wordIndex);

    renderCursor();
})