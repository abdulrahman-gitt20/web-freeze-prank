
const totalTime = 300;
let timeLeft = totalTime;
let prankRunning = true;
let soundEnabled = false;

const timer = document.getElementById("timer");
const status = document.getElementById("status");
const stopBtn = document.getElementById("stopBtn");

const messages = [
    "System Loading...",
    "Simulating Touch Delay...",
    "Temporary Glitch Detected...",
    "Recovering Interface...",
    "Visual Freeze Simulation...",
    "Almost Ready..."
];

// Sound effect using browser audio
let audioContext;

function playSound() {
    if (!soundEnabled || !prankRunning) return;

    try {
        audioContext ||= new AudioContext();

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = 650;

        gain.gain.setValueAtTime(0.04, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.2
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (error) {
        console.log("Audio unavailable");
    }
}

// Countdown
const countdown = setInterval(() => {

    if (!prankRunning) {
        clearInterval(countdown);
        return;
    }

    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    status.textContent =
        messages[Math.floor(Math.random() * messages.length)];

    playSound();

    if (timeLeft <= 0) {
        stopPrank();
    }

}, 1000);

// Start sound only after visitor enables it
const soundBtn = document.createElement("button");
soundBtn.textContent = "ENABLE SOUND";
soundBtn.style.marginRight = "8px";
stopBtn.before(soundBtn);

soundBtn.addEventListener("click", async () => {
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
        audioContext ||= new AudioContext();
        await audioContext.resume();
    }

    soundBtn.textContent = soundEnabled
        ? "SOUND ON"
        : "ENABLE SOUND";

    if (soundEnabled) playSound();
});

// Stop function
function stopPrank() {

    if (!prankRunning) return;

    prankRunning = false;

    clearInterval(countdown);

    if (audioContext) {
        audioContext.close();
    }

    status.textContent = "PRANK FINISHED!";
    timer.textContent = "DONE";

    stopBtn.textContent = "PRANK STOPPED";

    document.querySelector("h1").textContent =
        "JUST A PRANK!";
}

stopBtn.addEventListener("click", stopPrank);
