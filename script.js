let speedTypingTestEl = document.getElementById('speedTypingTest');
let spinnerEl = document.getElementById('spinner');
let resultEl = document.getElementById('result');
let timerEl = document.getElementById('timer');
let quoteDisplayEl = document.getElementById('quoteDisplay');
let quoteInputEl = document.getElementById('quoteInput');
let submitBtnEl = document.getElementById("submitBtn");
let resetBtnEl = document.getElementById('resetBtn');

let counter = 0;
let timerId = null;

// Show spinner at start
spinnerEl.classList.remove('d-none');

function startTimer() {
    timerId = setInterval(() => {
        counter++;
        timerEl.textContent = counter;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
    timerId = null;
}

function getQuote() {
    let options = { method: 'GET' };
    fetch('https://apis.ccbp.in/random-quote', options)
        .then(response => response.json())
        .then(jsonData => {
            spinnerEl.classList.add('d-none');
            quoteDisplayEl.textContent = jsonData.content;
        });
}

getQuote();

// Reset button
resetBtnEl.onclick = function() {
    spinnerEl.classList.remove('d-none');
    stopTimer();
    counter = 0;
    timerEl.textContent = "0";
    quoteInputEl.value = "";
    resultEl.textContent = "";
    getQuote();
    startTimer();
};

// Submit button
submitBtnEl.onclick = function() {
    if (quoteInputEl.value.trim() === quoteDisplayEl.textContent.trim()) {
        stopTimer();
        resultEl.textContent = "✅ You typed in " + counter + " seconds!";
        resultEl.style.color = "green";
    } else {
        resultEl.textContent = "❌ You typed incorrect sentence";
        resultEl.style.color = "red";
    }
};

// Start timer when first quote loads
startTimer();
