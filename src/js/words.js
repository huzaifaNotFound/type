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
export function renderWords (){
    container.replaceChildren()

    state.words = generateWords()
    state.typedWords = state.words.map(()=> "")

    state.words.forEach(word=>{
        const element = document.createElement("span")

        element.textContent = word
        container.appendChild(element)
    })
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