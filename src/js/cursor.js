const container = document.querySelector("#container");
const cursor = document.querySelector("#cursor");

const containerRect = container.getBoundingClientRect();

export function renderCursor(){
    const word = container.children[0];
    const wordRect = word.getBoundingClientRect();
    
    const x = wordRect.left - containerRect.left;
    const y = wordRect.top - containerRect.top;

    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
}
