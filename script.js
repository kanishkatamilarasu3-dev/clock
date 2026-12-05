
/* DIGITAL CLOCK */

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = String(hours).padStart(2, "0");

    const clock = document.getElementById("clockDisplay");
    const ampmDisplay = document.getElementById("ampm");
    const dateDisplay = document.getElementById("dateDisplay");

    if (clock) {
        clock.textContent = `${hours}:${minutes}:${seconds}`;
    }

    if (ampmDisplay) {
        ampmDisplay.textContent = ampm;
    }

    if (dateDisplay) {
        dateDisplay.textContent = now.toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
    }

    updateGreeting(now);
}

function updateGreeting(now) {

    const greeting = document.getElementById("greeting");

    if (!greeting) return;

    const hour = now.getHours();

    if (hour < 12) {
        greeting.textContent = "👋 Good Morning!";
    } else if (hour < 17) {
        greeting.textContent = "☀ Good Afternoon!";
    } else {
        greeting.textContent = "🌙 Good Evening!";
    }
}

updateClock();
setInterval(updateClock, 1000);


/* COUNTDOWN TIMER */

let countdownInterval = null;

function startCountdown() {

    const targetInput = document.getElementById("targetDate");
    const message = document.getElementById("countdownMessage");

    if (!targetInput || !message) return;

    const targetDate = new Date(targetInput.value).getTime();

    if (!targetInput.value || isNaN(targetDate)) {
        message.textContent = "Please select a valid date and time!";
        return;
    }

    if (targetDate <= Date.now()) {
        message.textContent = "Please select a future date and time!";
        return;
    }

    clearInterval(countdownInterval);

    message.textContent = "Your countdown is running!";

    function calculateCountdown() {

        const currentTime = Date.now();
        const difference = targetDate - currentTime;

        if (difference <= 0) {

            clearInterval(countdownInterval);

            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";

            message.textContent = "🎉 Your special moment has arrived!";

            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );
        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );
        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");
    }

    calculateCountdown();

    countdownInterval = setInterval(calculateCountdown, 1000);
}


/* RESET COUNTDOWN */

function resetCountdown() {

    clearInterval(countdownInterval);

    const targetInput = document.getElementById("targetDate");
    const message = document.getElementById("countdownMessage");

    if (targetInput) {
        targetInput.value = "";
    }

    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    if (message) {
        message.textContent = "Select a date and time to begin.";
    }
}


/* DARK AND LIGHT MODE */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const button = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark")) {
        button.textContent = "☀ Light";
    } else {
        button.textContent = "☾ Dark";
    }
}
// Save data automatically
function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Get saved data
function getData(key) {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : null;
}

// Delete saved data
function clearData(key) {
    localStorage.removeItem(key);
}