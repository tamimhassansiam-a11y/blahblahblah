const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const generators = {
  corporate() {
    const verbs = ["leverage", "synergize", "streamline", "disrupt", "optimize", "pivot", "circle back on", "operationalize"];
    const adjs = ["cross-functional", "scalable", "next-gen", "holistic", "agile", "mission-critical", "data-driven"];
    const nouns = ["paradigms", "deliverables", "bandwidth", "touchpoints", "value streams", "low-hanging fruit", "core competencies"];
    const ends = ["going forward.", "at the end of the day.", "to move the needle.", "by end of quarter.", "offline."];
    return `We need to ${pick(verbs)} our ${pick(adjs)} ${pick(nouns)} ${pick(ends)}`;
  },

  excuse() {
    const starts = ["Sorry, I couldn't finish it because", "I was going to, but", "Honestly,", "You won't believe this, but"];
    const middles = ["my cat", "the Wi-Fi", "a suspicious pigeon", "my neighbour's goat", "the load-shedding", "my laptop's feelings"];
    const ends = ["deleted my homework.", "needed emotional support.", "started a protest.", "went on strike.", "ate my charger."];
    return `${pick(starts)} ${pick(middles)} ${pick(ends)}`;
  },

  wisdom() {
    const a = ["A river", "The silent fish", "An empty cup", "A sleeping cat", "The tallest tree", "Yesterday's rice"];
    const b = ["never asks", "always remembers", "cannot see", "does not fear", "secretly knows"];
    const c = ["why the wind is late.", "the price of tomatoes.", "what Monday means.", "where the remote went.", "its own reflection."];
    return `"${pick(a)} ${pick(b)} ${pick(c)}"`;
  },

  blah() {
    const words = ["blah", "blah", "blah", "bleh", "blih", "bluh", "BLAH"];
    const len = 4 + Math.floor(Math.random() * 8);
    const text = Array.from({ length: len }, () => pick(words)).join(" ");
    return text.charAt(0).toUpperCase() + text.slice(1) + pick([".", "!", "?", "..."]);
  },
};

const output = document.getElementById("output");
const mode = document.getElementById("mode");
const countEl = document.getElementById("count");
let count = 0;

document.getElementById("generate").addEventListener("click", () => {
  output.textContent = generators[mode.value]();
  output.classList.remove("pop");
  void output.offsetWidth; // restart animation
  output.classList.add("pop");
  countEl.textContent = ++count;
});

document.getElementById("copy").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    e.target.textContent = "Copied!";
  } catch {
    e.target.textContent = "Failed";
  }
  setTimeout(() => (e.target.textContent = "Copy"), 1200);
});
