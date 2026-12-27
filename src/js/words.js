import {sentences} from "./sentences.js"
import {state} from "./states.js"


function generateSentences( count=7 ){
    return Array.from({length:count}, ()=>{
        const index = Math.floor(Math.random() * sentences.length)
        return sentences[index]
    })
}

const para = generateSentences().join(" ")
console.log(para)