import { state } from "./states.js";

const container = document.getElementById("container");
const cursor = document.getElementById("cursor");
const scrollContainer = document.getElementById("scrollContainer");

export function renderCursor() {
  const word = container.children[state.wordIndex];

  const lastLetter = word.children[state.charIndex - 1];

  const containerRect = container.getBoundingClientRect();
  const wordRect = word.getBoundingClientRect();

  const edge = lastLetter
    ? lastLetter.getBoundingClientRect().right
    : wordRect.left;

  const x = edge - containerRect.left;

  const y =
    wordRect.top - containerRect.top +
    (wordRect.height - cursor.offsetHeight) / 2;

  cursor.style.transform = `translate(${x}px, ${y}px)`;
}

export function updateScroll(){
  const word = container.children[state.wordIndex];

  const lineHeight = word.offsetHeight
  const wordTop = word.offsetTop;
  const scrollAmount = Math.max(0, wordTop - lineHeight);

  scrollContainer.style.transform =
  `translateY(-${scrollAmount}px)`;
}
