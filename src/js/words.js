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
