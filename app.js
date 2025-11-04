const testLineEl = document.getElementById("test-line");
const inputEl = document.getElementById("typing-input");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const historyBtn = document.getElementById("history-btn");
const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");

let lines = [
    "The quick brown fox jumps over the lazy dog.",
    "Typing fast requires focus and rhythm.",
    "Ifraj codes like a boss every single day.",
    "JavaScript makes websites come alive.",
    "Speed and accuracy are the keys to mastery.",
    "Practice typing daily to crush your limits!"
];

let currentLine = "";
let startTime = null;
let timerRunning = false;
let history = JSON.parse(localStorage.getItem("typingHistory")) || [];

function newLine() {
    currentLine = lines[Math.floor(Math.random() * lines.length)];

    testLineEl.innerHTML = `
    <div style="font-size: 1rem; color: #888; margin-bottom: 8px;">
      🔤 Type this line below:
    </div>
    <div id="line-content" style="font-size: 1.3rem;">
      ${currentLine.split("").map(ch => `<span>${ch}</span>`).join("")}
    </div>
  `;

    inputEl.value = "";
    resultEl.textContent = "";
    inputEl.disabled = false;
    inputEl.focus();
    timerRunning = false;
    startTime = null;

    // lil animation so it feels alive
    testLineEl.style.opacity = 0;
    testLineEl.style.transform = "translateY(10px)";
    setTimeout(() => {
        testLineEl.style.opacity = 1;
        testLineEl.style.transform = "translateY(0)";
        testLineEl.style.transition = "0.3s ease";
    }, 100);
}

function showHistory() {
    if (history.length === 0) {
        historyEl.textContent = "No history yet 😶";
        return;
    }
    historyEl.innerHTML = `<b>History:</b><br>${history
        .map((h, i) => `${i + 1}. ${h.name} — ${h.wpm} WPM`)
        .join("<br>")}`;
}

function calcWPM(timeTaken, text) {
    const words = text.trim().split(" ").length;
    const minutes = timeTaken / 60000;
    return Math.round(words / minutes);
}

inputEl.addEventListener("input", () => {
    const input = inputEl.value;
    const chars = testLineEl.querySelectorAll("span");

    if (!timerRunning && input.length === 1) {
        startTime = new Date();
        timerRunning = true;
    }

    chars.forEach((ch, i) => {
        const typedChar = input[i];
        if (typedChar == null) {
            ch.classList.remove("correct", "wrong");
        } else if (typedChar === ch.textContent) {
            ch.classList.add("correct");
            ch.classList.remove("wrong");
        } else {
            ch.classList.add("wrong");
            ch.classList.remove("correct");
        }
    });

    if (input === currentLine || event.inputType === "insertLineBreak") {
        finishTest();
    }
});

function finishTest() {
    const endTime = new Date();
    const timeTaken = endTime - startTime;
    const wpm = calcWPM(timeTaken, currentLine);
    inputEl.disabled = true;
    resultEl.innerHTML = `🔥 You scored <b>${wpm} WPM</b>!`;

    const name = prompt("Enter your name to save your score:");
    if (name) {
        history.push({ name, wpm });
        localStorage.setItem("typingHistory", JSON.stringify(history));
    }
}

startBtn.addEventListener("click", newLine);
resetBtn.addEventListener("click", newLine);
historyBtn.addEventListener("click", showHistory);

// Load first line on page load
window.onload = newLine;