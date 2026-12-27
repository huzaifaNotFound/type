const container = document.querySelector("#container");
const word = container.children[3];
const cursor = document.querySelector("#cursor");

const containerRect = container.getBoundingClientRect();
const wordRect = word.getBoundingClientRect();

const x = wordRect.left - containerRect.left;
const y = wordRect.top - containerRect.top;

cursor.style.left = `${x}px`;
cursor.style.top = `${y}px`;
