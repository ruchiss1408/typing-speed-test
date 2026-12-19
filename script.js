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


    if (e.key === "Backspace") {
        e.preventDefault();
        if (position === 0) {
            return;
        }
        span_arr[position].classList.remove("cursor");
        position--;

        span_arr[position].classList.remove("correct","wrong");
        span_arr[position].classList.add("cursor");

    }

    if (e.key.length !== 1) {
        return;
    }
    const current = span_arr[position];


    if (position >= span_arr.length) {
        return;
    }
    if (e.key === text[position]) {
        current.classList.add("correct");
    }
    else {
        current.classList.add("wrong");
    }

    e.preventDefault();

    current.classList.remove("cursor");
    position++;

    if (position < span_arr.length) {
        span_arr[position].classList.add("cursor");
    }

});