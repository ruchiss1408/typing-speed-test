const text = "the quick brown fox jumps over the lazy dog";

//the box on the page that holds the letter spans
const promptEl = document.getElementById("prompt");

//one span element per character of text, in order
const spans = [];

//index of the next character the user should type
let position = 0;

function buildPrompt() {

    const words = text.split(" ");

    words.forEach((word, wordIndex) => {

        const wordEl = document.createElement("span");
        wordEl.classList.add("word");

        word.split("").forEach((char, letterIndex) => {
            const span = document.createElement("span");
            span.textContent = char;
            spans.push(span);

            if (wordIndex === 0 && letterIndex === 0) {
                span.classList.add("cursor");
            }

            wordEl.appendChild(span);
        });

        promptEl.appendChild(wordEl);

        if (wordIndex < words.length - 1) {
            const spaceSpan = document.createElement("span");
            spaceSpan.textContent = " ";
            spans.push(spaceSpan);
            promptEl.appendChild(spaceSpan);
        }
    });

}

function handle_key(e) {

    if (e.key === " ") {
        e.preventDefault();

        if (position < spans.length) {
            spans[position].classList.remove("cursor");
        }

        //move position forward until we land on the space character itself,
        //then one more step past it, to the first letter of the next word

        while (position < spans.length && text[position] !== " ") {
            position++;
        }
        position++;
        //step past the space itself
        if (position < spans.length) {
            spans[position].classList.add("cursor");
        }

        return;
    }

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
document.addEventListener("keydown", handle_key);