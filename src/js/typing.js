import { state } from "./states.js";

function handleCharacters(key){
    const index = state.wordIndex

    const target = state.words[index]
    const expected = target[state.charIndex]

    state.totalKeys++

    if (key === expected){
      state.correctKeys++
    }

    state.typedWords[index] += key
}

function handleSpace (){
    const index = state.wordIndex

    const target = state.words[index];
    const typed = state.typedWords[index];

    if (typed.length === 0 )return  
    if (index >= state.words.length - 1) return;

    state.totalKeys++

    if(typed.length == target.length){
      state.correctKeys++ 
    }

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
