import { state } from "./states.js";

function handleCharacters(key){
    const index = state.wordIndex

    state.typedWords[index] += key
}

function handleSpace (){
    const index = state.wordIndex

    if (state.typedWords[index].lenght === 0 )return  
    if (index >= state.words.length - 1) return;

    state.wordIndex++
}

function handleBackspace(){
    const index = state.wordIndex

    if (state.charIndex > 0){
        state.typedWords[index] = state.typedWords[index].slice(0, -1)
    } else if (index> 0){
        state.wordIndex--
    }
}

export function handleKey(key) {
  if (key === "Backspace") {
    handleBackspace();
  } else if (key === " ") {
    handleSpace();
  } else {
    handleCharacters(key);
  }
}