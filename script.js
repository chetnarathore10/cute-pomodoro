// Timer variables
let workTime = 25 * 60; // 25 minutes
let breakTime = 5 * 60; // 5 minutes
let timeLeft = workTime;
let isWorking = true;
let isRunning = false;
let timerInterval;
let sessionsCompleted = 0;

// DOM elements
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const themeToggle = document.getElementById('themeToggle');
const progressBar = document.getElementById('progressBar');
const sessionCount = document.getElementById('sessionCount');
const modeIndicator = document.getElementById('modeIndicator');
const clickSound = document.getElementById('clickSound');
const alarmSound = document.getElementById('alarmSound');

// Sound functions
function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}

function playAlarmSound() {
  alarmSound.currentTime = 0;
  alarmSound.play();
}

// Timer functions
function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  // Update progress bar
  const totalTime = isWorking ? workTime : breakTime;
  const progressPercentage = (timeLeft / totalTime) * 100;
  progressBar.style.width = `${progressPercentage}%`;
}

function startTimer() {
  if (timerInterval) return;
  
  isRunning = true;
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      playAlarmSound();
      
      if (isWorking) {
        // Work session completed
        sessionsCompleted++;
        sessionCount.textContent = sessionsCompleted;
        
        // Start break
        isWorking = false;
        timeLeft = breakTime;
        document.body.classList.add('break-mode');
        modeIndicator.textContent = 'Break Time!';
        alert('🍵 Time for a break!');
      } else {
        // Break completed
        isWorking = true;
        timeLeft = workTime;
        document.body.classList.remove('break-mode');
        modeIndicator.textContent = 'Work Mode';
        alert('⏰ Break is over! Back to work!');
      }
      
      updateTimer();
      startTimer(); // Automatically start next session
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

function resetTimer() {
  pauseTimer();
  isWorking = true;
  timeLeft = workTime;
  document.body.classList.remove('break-mode');
  modeIndicator.textContent = 'Work Mode';
  updateTimer();
}

// Event listeners
startBtn.addEventListener('click', () => {
  playClickSound();
  startTimer();
});

pauseBtn.addEventListener('click', () => {
  playClickSound();
  pauseTimer();
});

resetBtn.addEventListener('click', () => {
  playClickSound();
  resetTimer();
});

themeToggle.addEventListener('click', () => {
  playClickSound();
  document.body.classList.toggle('dark-mode');
});

// Initialize
updateTimer();