//pool of words to randomly generate the prompt from
const WORD_BANK = ["the", "of", "and", "to", "in", "is", "you", "that", "it", "he",
    "was", "for", "on", "are", "as", "with", "his", "they", "at", "be",
    "this", "have", "from", "or", "one", "had", "by", "word", "but", "not",
    "what", "all", "were", "we", "when", "your", "can", "said", "there", "use",
    "keyboard", "browser", "function", "variable", "practice", "progress", "simple"];

function randomWords(count) {
    const words = [];
    for (let i = 0; i < count; i++) {
        const index = Math.floor(Math.random() * WORD_BANK.length);
        words.push(WORD_BANK[index]);
    }
    return words.join(" ");
}

let text = randomWords(30);

//the box on the page that holds the letter spans
const promptEl = document.getElementById("prompt");

//one span element per character of text, in order
const spans = [];

//index of the next character the user should type
let position = 0;
let totalKeystrokes = 0;

let time_limit = 30;
let correctKeystrokes = 0;
let started = false;
let startTime = 0;
let timerId = null;
let finished = false;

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

    if (finished) {
        return;
    }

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

        //if we're backspacing onto an extra letter, remove it completely
        if (spans[position].classList.contains("extra")) {
            spans[position].remove();          //removes it from the page
            spans.splice(position, 1);          // emoves it from our tracking array
            text = text.slice(0, position) + text.slice(position + 1); //removes it from text
            //position now correctly points at the letter before the removed one
        }
        else {
            spans[position].classList.remove("correct", "wrong");
        }

        spans[position].classList.add("cursor");
        return;
    }
    if (e.key.length !== 1) {
        return;
    }

    if (!started) {
        startTimer();
    }

    if (position >= spans.length - 10) {
        extendPrompt();
    }
    // Extra letter: the user is still typing but has already filled this word
    // Extra letter: user has typed more letters than the word contains
    if (text[position] === " ") {

        const extraSpan = document.createElement("span");
        extraSpan.textContent = e.key;
        extraSpan.className = "char extra";

        // Find the current word
        const wordEl = spans[position - 1].parentElement;

        // Display the extra letter after the word
        wordEl.appendChild(extraSpan);

        spans.splice(position, 0, extraSpan);
        text = text.slice(0, position) + e.key + text.slice(position);

        e.preventDefault();

        //ount this extra letter
        totalKeystrokes++;

        spans[position].classList.remove("cursor");
        position++;
        if (position < spans.length) {
            spans[position].classList.add("cursor");
        }

        return;
    }

    if (position >= spans.length) {
        return;
    }

    const current = spans[position];

    totalKeystrokes++;

    if (e.key === text[position]) {
        correctKeystrokes++;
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

    updateLiveStats();

}

//given a position, find the index of the next space character at or after it.
//if there's no space (end of text), returns spans.length.
function endOfWord(fromPosition) {
    let i = fromPosition;
    while (i < spans.length && text[i] !== " ") {
        i++;
    }
    return i;
}

//coutdown function added for timer
function startTimer() {
    started = true;
    startTime = Date.now();
    timerId = setInterval(tick, 100);
}

function tick() {
    const elapsedMs = Date.now() - startTime;
    const remaining = Math.max(0, time_limit * 1000 - elapsedMs);
    document.getElementById("timer").textContent = Math.ceil(remaining / 1000);

    if (remaining <= 0) {
        endTest();
    }
    updateLiveStats();
}

function endTest() {
    finished = true;
    clearInterval(timerId);

    const correctChars = document.querySelectorAll("#prompt .correct").length;
    const mistakes = totalKeystrokes - correctKeystrokes;
    const minutes = time_limit / 60;
    const finalWpm = Math.round((correctChars / 5) / minutes);
    const finalAccuracy = totalKeystrokes ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100;

    document.getElementById("finalWpm").textContent = finalWpm;
    document.getElementById("finalAccuracy").textContent = finalAccuracy + "%";
    document.getElementById("finalCorrect").textContent = correctChars;
    document.getElementById("finalMistakes").textContent = mistakes;

    document.getElementById("results").classList.remove("hidden");

    const result = {
        wpm: finalWpm,
        accuracy: finalAccuracy,
        date: Date.now(),
        duration: time_limit
    };

    const history = JSON.parse(localStorage.getItem("typingHistory")) || [];
    history.push(result);
    localStorage.setItem("typingHistory", JSON.stringify(history));

    showBestWpm();
    renderHistoryChart();
}

function updateLiveStats() {
    const elapsedMs = started ? Date.now() - startTime : 0;
    const minutes = Math.max(elapsedMs, 1000) / 60000;
    const correctChars = document.querySelectorAll("#prompt .char.correct, #prompt .correct").length;

    document.getElementById("wpm").textContent = Math.round((correctChars / 5) / minutes);
    document.getElementById("accuracy").textContent = (totalKeystrokes ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100) + "%";
}

function extendPrompt() {
    const moreWords = randomWords(30).split(" ");

    //a separating space before the new batch
    const spaceSpan = document.createElement("span");
    spaceSpan.textContent = " ";
    spans.push(spaceSpan);
    promptEl.appendChild(spaceSpan);
    text += " ";

    moreWords.forEach((word, wordIndex) => {
        const wordEl = document.createElement("span");
        wordEl.classList.add("word");

        word.split("").forEach((char) => {
            const span = document.createElement("span");
            span.textContent = char;
            spans.push(span);
            wordEl.appendChild(span);
        });

        promptEl.appendChild(wordEl);
        text += word;

        if (wordIndex < moreWords.length - 1) {
            const sp = document.createElement("span");
            sp.textContent = " ";
            spans.push(sp);
            promptEl.appendChild(sp);
            text += " ";
        }
    });
}
function restartTest() {
    clearInterval(timerId);

    started = false;
    finished = false;
    totalKeystrokes = 0;
    correctKeystrokes = 0;
    position = 0;
    spans.length = 0;

    document.getElementById("timer").textContent = time_limit;
    document.getElementById("wpm").textContent = 0;
    document.getElementById("accuracy").textContent = "100%";
    document.getElementById("results").classList.add("hidden");

    promptEl.innerHTML = "";
    text = randomWords(30);
    buildPrompt();

    promptEl.focus();
}

function showBestWpm() {
    const history = JSON.parse(localStorage.getItem("typingHistory")) || [];

    if (history.length === 0) {
        document.getElementById("bestWpm").textContent = "";
        return;
    }

    const wpms = history.map((result) => result.wpm);
    const best = Math.max(...wpms);
    document.getElementById("bestWpm").textContent = "Personal best: " + best + " WPM";
}

function toggleTheme() {
    const root = document.documentElement;
    const isLight = root.dataset.theme === "light";
    root.dataset.theme = isLight ? "dark" : "light";
    document.getElementById("themeToggle").textContent = isLight ? "Light mode" : "Dark mode";
}

function renderHistoryChart() {
    const history = JSON.parse(localStorage.getItem("typingHistory")) || [];
    const durations = [15, 30, 60];
    const colors = { 15: "#4caf50", 30: "#e2b714", 60: "#2196f3" };
    const datasets = durations.map((d) => {
        const filtered = history.filter((result) => result.duration === d);
        return {
            label: "WPM-" + d,
            data: filtered.map((result) => result.wpm),
            borderColor: colors[d],
            tension: 0.3
        };
    });

    const maxLength = Math.max(...datasets.map((ds) => ds.data.length), 0);
    const labels = Array.from({ length: maxLength }, (_, i) => "Test " + (i + 1));
    const canvas = document.getElementById("historyChart");
    if (window.historyChartInstance) {
        window.historyChartInstance.destroy();
    }


    window.historyChartInstance = new Chart(canvas, {
        type: "line",
        data: { labels: labels, datasets: datasets },
        options: { maintainAspectRatio: false }
    });
}
function setDuration(seconds) {
    time_limit = seconds;
    document.querySelectorAll(".duration-btn").forEach((btn) => {
        btn.classList.remove("active");
    });

    document.querySelector(`.duration-btn[data-duration="${seconds}"]`).classList.add("active");

    restartTest();
}

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("restart").addEventListener("click", restartTest);
buildPrompt();
showBestWpm();
renderHistoryChart();
document.addEventListener("keydown", handle_key);
document.querySelectorAll(".duration-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        setDuration(Number(btn.dataset.duration));
    });
});
