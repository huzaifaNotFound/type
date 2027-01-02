import {sentences} from "./sentences.js"
import {state} from "./states.js"

//generating paragraph
function generateWords( count=7 ){
    return Array.from({length:count}, ()=>{
        const index = Math.floor(Math.random() * sentences.length)
        return sentences[index]
    })
    .join(" ")
    .split(" ")
}


//rendering
const container = document.querySelector("#container")
export function renderWords() {
  container.replaceChildren();

  state.words = [];
  state.typedWords = [];

  appendWords();
}   

export function appendWords(){
    const batch = generateWords(16)

    const fragment = document.createDocumentFragment()

    batch.forEach(word =>{
        state.words.push(word)
        state.typedWords.push("")

        const element = document.createElement("span")

        element.textContent = word
        element.className = "whitespace-nowrap"

        fragment.appendChild(element)
    })
    container.appendChild(fragment)
}
 
export function updateWords (index){
    const element = container.children[index];

    const target = state.words[index];
    const typed = state.typedWords[index];

    element.replaceChildren();

    for(let i = 0; i < Math.max(target.length, typed.length) ; i++){ 
        const letter = document.createElement("span")

        letter.textContent = target[i] ?? typed[i]

        if(i < typed.length || index <state.wordIndex){
            letter.className =
                typed[i] === target[i] ? "text-ink" : "text-mistake";
        }

        element.appendChild(letter)
    }
}