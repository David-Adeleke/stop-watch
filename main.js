const hourEl = document.getElementById("hours");
const minuteEl = document.getElementById("minutes");
const secondEl = document.getElementById("seconds");
const milliEl = document.getElementById("milli-seconds");

const startStopBtn = document.querySelector(".start-stop");
const resetBtn = document.querySelector(".reset");
const clearBtn = document.querySelector(".clear");
const lapBtn = document.querySelector(".lap");
const darkModeToggle = document.querySelector('.themeBtn')

let hours = 0;
let minutes = 0;
let seconds = 0;
let milliSeconds = 0;

let timer = null;
let isRunning = false;

function updateTimer() {
  milliSeconds += 10;
  if (milliSeconds >= 1000) {
    milliSeconds = 0;
    seconds++;
  }
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes >= 60) {
    minutes = 0;
    hours++;
  }

  hourEl.textContent = hours < 10 ? "0" + hours : hours;
  minuteEl.textContent = minutes < 10 ? "0" + minutes : minutes;
  secondEl.textContent = seconds < 10 ? "0" + seconds : seconds;
  milliEl.textContent = milliSeconds < 10 ? "00" + milliSeconds : milliSeconds < 100 ? "0" + milliSeconds : milliSeconds;
}


// START/STOP BUTTON FUNCTIONALITY
startStopBtn.addEventListener("click", function () {
  if (!isRunning) {
    timer = setInterval(updateTimer, 10);
    isRunning = true;
    startStopBtn.textContent = "STOP";
  } else {
    clearInterval(timer);
    isRunning = false;
    startStopBtn.textContent = "START";
  }
});


// CLEAR BUTTON FUNCTIONALITY
clearBtn.addEventListener('click', function () {
  clearInterval(timer);
  isRunning = false
  hours = 0
  minutes = 0
  seconds = 0
  milliSeconds = 0
  hourEl.textContent = "00"
  minuteEl.textContent = "00"
  secondEl.textContent = "00"
  milliEl.textContent = "000"
  startStopBtn.textContent = "START"

  // Clear laps record
  document.querySelector('.laps').innerHTML = '<h2>Lap Record</h2>'
})


// RESET BUTTON FUNCTIONALITY
resetBtn.addEventListener('click', function () {
  clearInterval(timer);
  isRunning = false
  hours = 0
  minutes = 0
  seconds = 0
  milliSeconds = 0
  hourEl.textContent = "00"
  minuteEl.textContent = "00"
  secondEl.textContent = "00"
  milliEl.textContent = "000"
  startStopBtn.textContent = "START"
})


// LAP BUTTON FUNCTIONALITY
lapBtn.addEventListener('click', function () {
  if(isRunning) {
    const lapTime = document.createElement('p')
    lapTime.textContent = `${hours < 10 ? "0" + hours : hours}:${minutes < 10 ? "0" + minutes : minutes}:${seconds < 10 ? "0" + seconds : seconds}:${milliSeconds < 10 ? "00" + milliSeconds : milliSeconds < 100 ? "0" + milliSeconds : milliSeconds}`
    document.querySelector('.laps').appendChild(lapTime)
  }
})

// DARK MODE TOGGLE
darkModeToggle.addEventListener('click', function() {
  document.body.classList.toggle('dark-mode')
  if(document.body.classList.contains('dark-mode')) {
    darkModeToggle.textContent = "Light Mode"
  } else {
    darkModeToggle.textContent = "Dark Mode"
  }
})