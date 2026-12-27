export const state = {
  words: [],
  typedWords: [],

  wordIndex: 0,

  get charIndex(){
    return this.wordIndex[this.typedWords]?.length ?? 0;
  },

  duration: 30,
  status: "ready",

  correctKeys: 0,
  totalKeys: 0,
  intervals: [],
}

export function resetStates (){
    state.wordIndex = 0,
    state.words = [],
    state.typedWords = [];

    state.correctKeys = 0;
    state.totalKeys = 0;

    state.status = "ready";
    state.intervals = []
}