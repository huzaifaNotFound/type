export const state = {
  words: [],
  typedWords: [],

  wordIndex: 0,

  get charIndex() {
    return this.typedWords[this.wordIndex]?.length ?? 0;
  },

  duration: 30,
  timeLeft: 30,
  status: "ready",

  correctKeys: 0,
  totalKeys: 0,
  intervals: [],
}

export function resetStates (){
    state.wordIndex = 0
    state.words = []
    state.typedWords = [];

    state.correctKeys = 0;
    state.totalKeys = 0;

    state.status = "ready";
    state.timeLeft = state.duration;
    state.intervals = new Array(
      state.duration / 3
    ).fill(0)
}