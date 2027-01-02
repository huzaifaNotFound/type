import { state } from "./states.js";

function countCorrectCharacters(){
    let correct = 0

    for (let i = 0; i <= state.wordIndex; i++){
        const target = state.words[i]
        const typed = state.typedWords[i]

        for (let j =0; j < typed.length; j++){
            if (typed[j] === target[j]){
                correct++
            }
        }
        if (i < state.wordIndex && typed.length === target.length){
            correct++
        }
    }
    return correct;
}

export function calculateWPM(){
    const correct = countCorrectCharacters()
    const words = correct/ 5
    const minutes = state.duration /60 
    return Math.round(words/ minutes)
}

export function calculateAccuracy(){
    if (state.totalKeys === 0) return 0

    const accuracy = (state.correctKeys/ state.totalKeys) *100

    return Math.round(accuracy)
}

export function calculateConsistency() {
  const intervals = state.intervals;

  if (intervals.length === 0) return 0;

  const mean =
    intervals.reduce((sum, value) => sum + value, 0)
    / intervals.length;

  if (mean === 0) return 0;

  const variance =
    intervals.reduce((sum, value) => {
      return sum + (value - mean) ** 2;
    }, 0) / intervals.length;

  const deviation = Math.sqrt(variance);

  const consistency = (1 - deviation / mean) * 100;

  return Math.round(Math.max(0, consistency));
}

export function displayResults(){
    const wpm = calculateWPM()
    const accuracy = calculateAccuracy()
    const consistency = calculateConsistency()
    const mistakes = state.totalKeys - state.correctKeys
    const mistakeLabel = mistakes === 1 ? "mistake" : "mistakes";


    document.getElementById("wpm").textContent = wpm
    document.getElementById("accuracy").textContent= `${accuracy}%`
    document.getElementById("consistency").textContent= `${consistency}%`
    document.getElementById("resultSummary").textContent= `${state.duration}% seconds · ${mistakes} ${mistakeLabel}`
    
}