# Typing Speed Test

A Monkeytype-inspired typing speed test built completely from scratch using  HTML, CSS, and JavaScript — no frameworks, no libraries (except Chart.js for the history graph).

**Live demo:** [your-vercel-link-here](https://your-project.vercel.app)

## Features

- Character-by-character typing with live correctness coloring
- Word-skip on space, full Monkeytype-style extra-letter handling
- Backspace support (including undoing extra letters)
- Infinite word generation — never run out of text mid-test
- Selectable test duration: 15 / 30 / 60 seconds
- Live WPM and accuracy tracking
- Results screen with final stats
- Personal best tracking via localStorage
- Full test history chart (powered by Chart.js), split by duration
- Dark mode (animated night sky with moon, clouds, and twinkling stars) and light mode (snowy theme), fully toggleable

## Built with

- HTML5
- CSS3 (custom properties/variables for theming, keyframe animations)
- Vanilla JavaScript (no frameworks)
- [Chart.js](https://www.chartjs.org/) for the history graph

## Running locally

1. Clone the repo:
   ```bash
   git clone https://github.com/ruchiss1408/typing-speed-test.git
   ```
2. Open `index.html` in your browser (or use a tool like VS Code's Live Server extension).

## What I learned

This project was built line by line to learn core web fundamentals: DOM manipulation, event handling, CSS theming with custom properties, array/string manipulation, localStorage, and debugging real issues like z-index stacking, duplicate IDs, and scoped CSS animations.