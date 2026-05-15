let timeLeft = 3600;
let intervalId = null;
const TOTAL_TIME = 3600;
const CIRCUMFERENCE = 628.32;

function minsHours(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins.toString().padStart(2, '0') + ':' + secs.toString().padStart(2, '0');
}

function updateRing() {
  const ring = document.getElementById('progressRing');
  if (ring) {
    const progress = timeLeft / TOTAL_TIME;
    ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  }
}

function timerReset() {
  timeLeft = TOTAL_TIME;
  const timerEl = document.getElementById('timer');
  if (timerEl) timerEl.textContent = minsHours(timeLeft);
  const msgEl = document.getElementById('message');
  if (msgEl) msgEl.textContent = '';
  updateRing();
}

const startBtn = document.getElementById('startBtn');
if (startBtn) {
  startBtn.addEventListener('click', () => {
    if (intervalId || timeLeft <= 0) return;
    localStorage.setItem('sessionsToday', (parseInt(localStorage.getItem('sessionsToday') || '0') + 1).toString());
    const streak = parseInt(localStorage.getItem('streak') || '0');
    localStorage.setItem('streak', (streak + 1).toString());
    intervalId = setInterval(() => {
      timeLeft--;
      const timerEl = document.getElementById('timer');
      if (timerEl) timerEl.textContent = minsHours(timeLeft);
      updateRing();
      if (timeLeft <= 0) {
        clearInterval(intervalId);
        intervalId = null;
        const msgEl = document.getElementById('message');
        if (msgEl) msgEl.textContent = 'Session complete!';
      }
    }, 1000);
  });
}

document.addEventListener('mousemove', () => {
  if (intervalId) timerReset();
});

document.addEventListener('keypress', () => {
  if (intervalId) timerReset();
});

const timerEl = document.getElementById('timer');
if (timerEl) timerEl.textContent = minsHours(timeLeft);

function login() {
  const username = document.getElementById("username").value;
  if (username.trim() === "") {
    alert("Enter a name");
    return;
  }
  localStorage.setItem("user", username);
  window.location.href = "index.html";
}

window.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("user");
  if (user) {
    const nav = document.querySelector(".options");
    if (nav) {
      const userDisplay = document.createElement("span");
      userDisplay.textContent = "Hi, " + user;
      userDisplay.style.cssText = "color:rgba(255,255,255,0.7);font-size:14px;font-weight:600;padding:0 8px;";
      nav.appendChild(userDisplay);
    }
  }
});

window.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("friendsList")) {
    renderFriends();
  }
});