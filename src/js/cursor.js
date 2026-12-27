import { state } from "./states.js";

const container = document.getElementById("container");
const cursor = document.getElementById("cursor");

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
