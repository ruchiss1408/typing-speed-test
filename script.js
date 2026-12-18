const text = "the quick brown fox jumps over the lazy dog";
const promptEl = document.getElementById("prompt");

const span_arr = [];
text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    span_arr.push(span);
    if (i === 0) {
        span.classList.add("cursor");
    }
    promptEl.appendChild(span);
});

let position = 0;
document.addEventListener("keydown", (e) => {
    e.preventDefault();
    console.log(e.key, text[position] === e.key, text[position]);
});