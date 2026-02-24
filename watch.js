let hours = 0;
let minutes = 0;
let seconds = 0;
let timerInterval;
let running = false;
const timer = document.getElementById("timer");
const laps = document.getElementById("laps");
function updateTimer() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  timer.textContent = 
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds);
}
document.getElementById("start").addEventListener("click", function() {
  if (!running) {
    timerInterval = setInterval(updateTimer, 1000);
    running = true;
  }
});
document.getElementById("pause").addEventListener("click", function() {
  clearInterval(timerInterval);
  running = false;
});
document.getElementById("reset").addEventListener("click", function() {
  clearInterval(timerInterval);
  running = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  timer.textContent = "00:00:00";
  laps.innerHTML = "";
});
document.getElementById("lap").addEventListener("click", function() {
  if (running) {
    const li = document.createElement("li");
    li.textContent = timer.textContent;
    laps.appendChild(li);
  }
});
