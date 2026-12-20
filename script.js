const text = "the quick brown fox jumps over the lazy dog";

//the box on the page that holds the letter spans
const promptEl = document.getElementById("prompt");

//one span element per character of text, in order
const spans = [];

//index of the next character the user should type
let position = 0;

function buildPrompt(){
text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    spans.push(span);
    if (i === 0) {
        span.classList.add("cursor");
    }
    promptEl.appendChild(span);
});
}

function handle_key(e){
    if (e.key === "Backspace") {
        e.preventDefault();
        if (position === 0) {
            return;
        }
        if (position < spans.length) {
            spans[position].classList.remove("cursor");
        }
        position--;

        spans[position].classList.remove("correct", "wrong");
        spans[position].classList.add("cursor");
        return;

    }

    if (e.key.length !== 1) {
        return;
    }

    if (position >= spans.length) {
        return;
    }

    const current = spans[position];

    if (e.key === text[position]) {
        current.classList.add("correct");
    }
    else {
        current.classList.add("wrong");
    }

    e.preventDefault();

    current.classList.remove("cursor");
    position++;

    if (position < spans.length) {
        spans[position].classList.add("cursor");
    }
}
buildPrompt();
document.addEventListener("keydown",handle_key);