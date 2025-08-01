// ===== VARIABLES ===== //
const micBtn = document.getElementById('micBtn');
const statusText = document.getElementById('status');
let recognition;
let isListening = false;
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent);

// ===== MOBILE SETUP ===== //
if (isMobile) {
  document.body.classList.add('mobile');
  // Larger tap targets for mobile
  micBtn.style.padding = '22px 44px';
}

// ===== CORE FUNCTIONS ===== //
function startListening() {
  isListening = true;

  // Visual feedback
  const visualizer = document.createElement('div');
  visualizer.className = 'visualizer';
  document.body.appendChild(visualizer);

  // Context-aware prompts
  statusText.textContent = window.location.pathname.includes("success.html")
    ? "Listening...!"
    : "Listening... Say 'YES' now!";

  // Speech recognition setup
  recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-US';
  recognition.onresult = window.location.pathname.includes("success.html")
    ? handleEyesChallenge
    : handleYesChallenge;
  recognition.start();

  // Auto-stop after 3 seconds of silence
  setTimeout(() => {
    if (recognition && recognition.state === 'listening') {
      recognition.stop();
      statusText.textContent = "Azwaaz nahi aai...Phirse.";
    }
  }, 3000);
}

function handleYesChallenge(event) {
  const spoken = event.results[0][0].transcript.trim().toLowerCase();
  if (spoken.includes("yes")) {
    window.location.href = "success.html";
  } else {
    statusText.textContent = "Azwaaz nahi aai...Phirse.";
  }
}

function handleEyesChallenge(event) {
    const spoken = event.results[0][0].transcript.trim().toLowerCase();

    if (!/^(eyes?|ice|ais|i's|ayes)$/i.test(spoken)) {
        // Redirect to new reward page
        window.location.href = "reward.html";
    } else {
        statusText.textContent = "Na Na! ye to EYES bole. Phirse Try karo";
    }
}

function stopListening() {
  isListening = false;

  if (recognition) {
    recognition.stop();
  }

  // Clean up visualizer
  const visualizer = document.querySelector('.visualizer');
  if (visualizer) {
    document.body.removeChild(visualizer);
  }

  statusText.textContent = "(Press and hold the button while speaking)";
}

function createConfetti() {
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.style.left = Math.random() * 100 + 'vw';
  confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
  document.body.appendChild(confetti);

  setTimeout(() => confetti.remove(), 2000);
}

// ===== EVENT LISTENERS ===== //
micBtn.addEventListener('mousedown', startListening);
micBtn.addEventListener('touchstart', startListening);
micBtn.addEventListener('mouseup', stopListening);
micBtn.addEventListener('touchend', stopListening);

// ===== TOUCH OPTIMIZATIONS ===== //
document.addEventListener('touchmove', (e) => {
  if (isListening) e.preventDefault();
}, { passive: false });