// -- ドロップダウンメニューの実装 ---

const subjectDropdown = document.querySelector('.timer-container__subject-dropdown');
const dropdownText = subjectDropdown.querySelector('.timer-container__subject-dropdown-text');
const dropdownIcon = subjectDropdown.querySelector('.timer-container__subject-dropdown-icon');

const subjects = ['基本情報技術者試験', '情報セキュリティマネジメント', '簿記3級', 'FP3級', 'TOEIC600点', 'Python3エンジニア認定基礎試験'];

const dropdownMenu = document.createElement('div');
dropdownMenu.classList.add('timer-container__subject-dropdown-menu');

let selectedSubject = null; // 選択資格
let subjectTimes = JSON.parse(localStorage.getItem('subjectTimes') || '{}');      // 資格ごとの合計学習時間（秒）

subjects.forEach(subject => {
    const item = document.createElement('div');
    item.classList.add('timer-container__subject-dropdown-item');
    item.textContent = subject;
    dropdownMenu.appendChild(item);

    item.addEventListener('click', () => {
        dropdownText.textContent = subject;
        selectedSubject = subject;
        dropdownMenu.style.display = 'none';
        displayStudyTime();
        displayAllSubjects();
        displayTotalStudyTime(); // ←追加
    });
});

document.body.appendChild(dropdownMenu);

subjectDropdown.addEventListener('click', () => {
    dropdownMenu.style.display = dropdownMenu.style.display === 'flex' ? 'none' : 'flex';
    dropdownIcon.classList.toggle('rotated');
});

document.addEventListener('click', (event) => {
    if (!subjectDropdown.contains(event.target) && !dropdownMenu.contains(event.target)) {
        dropdownMenu.style.display = 'none';
    }
});

// -- ストップウォッチ機能の実装 ---

let timer;
let isRunning = false;
let elapsedTime = 0;

const timeDisplay = document.querySelector('.p-timer__time');
const startButton = document.querySelector('.p-button-start');
const pauseButton = document.querySelector('.p-button-pause');
const stopButton = document.querySelector('.p-button-stop');
const studyTimeValue = document.querySelector('.timer-container__study-time-value');
const studyTimeList = document.querySelector('.timer-container__time-list');

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
stopButton.addEventListener('click', stopTimer);

const goalInput = document.getElementById('goal-minutes');
let goalSeconds = Number(goalInput?.value || 30) * 60;

// 入力変更時に目標秒数を更新
goalInput?.addEventListener('input', () => {
  goalSeconds = Number(goalInput.value) * 60;
});

// タイマー進行中に目標到達チェック
function startTimer() {
  if (!selectedSubject) return alert("資格を選択してください");
  if (isRunning) return;
  isRunning = true;
  const startTime = Date.now() - elapsedTime;
  timer = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    const seconds = Math.floor(elapsedTime / 1000);
    updateDisplay(seconds);

    // 目標到達チェック
    if (goalSeconds > 0 && seconds >= goalSeconds) {
      clearInterval(timer);
      isRunning = false;
      alert('目標時間に到達しました！お疲れさま！');
    }
  }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    isRunning = false;
    clearInterval(timer);
}

function stopTimer() {
    if (!selectedSubject) return alert("資格を選択してください");
    isRunning = false;
    clearInterval(timer);

    const seconds = Math.floor(elapsedTime / 1000);
    if (seconds > 0) {
        subjectTimes[selectedSubject] = (subjectTimes[selectedSubject] || 0) + seconds;
        localStorage.setItem('subjectTimes', JSON.stringify(subjectTimes));
    }

    elapsedTime = 0;
    updateDisplay(0);
    displayStudyTime();
    displayAllSubjects();
    displayTotalStudyTime(); // ←追加
}

function updateDisplay(totalSeconds) {
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const min = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const sec = String(totalSeconds % 60).padStart(2, '0');
    timeDisplay.textContent = `${hrs}:${min}:${sec}`;
}

// 選択資格の合計学習時間を HH:MM:SS 形式で表示
function displayStudyTime() {
    if (!selectedSubject || !studyTimeValue) return;

    const totalSeconds = subjectTimes[selectedSubject] || 0;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');

    studyTimeValue.textContent = `${h}:${m}:${s}`;
}

// 全資格の学習時間を一覧表示
function displayAllSubjects() {
    if (!studyTimeList) return;

    studyTimeList.innerHTML = '';

    for (const [subject, totalSeconds] of Object.entries(subjectTimes)) {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        const h = String(hours).padStart(2,'0');
        const m = String(minutes).padStart(2,'0');
        const s = String(seconds).padStart(2,'0');

        const item = document.createElement('div');
        item.classList.add('timer-container__time-item');
        item.textContent = `${subject} : ${h}:${m}:${s}`;
        studyTimeList.appendChild(item);
    }
}

function displaySelectedSubjectHistory() {
  if (!studyTimeList || !selectedSubject) return;

  studyTimeList.innerHTML = '';

  // 例: subjectTimes[selectedSubject]が履歴配列の場合
  const subjectTimes = JSON.parse(localStorage.getItem('subjectTimes') || '{}');
  const totalSeconds = subjectTimes[selectedSubject] || 0;

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  const s = String(seconds).padStart(2, '0');

  const item = document.createElement('div');
  item.classList.add('timer-container__time-item');
  item.textContent = `${selectedSubject} : ${h}:${m}:${s}`;
  studyTimeList.appendChild(item);
}

// 資格選択時に呼ぶ
function onSubjectChange(subject) {
  selectedSubject = subject;
  displayStudyTime();
  displaySelectedSubjectHistory();
}

// 初期表示
updateDisplay(0);
if (studyTimeValue) studyTimeValue.textContent = '00:00:00';

// 総合計学習時間を表示
function displayTotalStudyTime() {
  // localStorageから最新のsubjectTimesを取得
  const subjectTimes = JSON.parse(localStorage.getItem('subjectTimes') || '{}');
  let totalSeconds = 0;
  for (const sec of Object.values(subjectTimes)) {
    totalSeconds += Number(sec);
  }
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const min = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const sec = String(totalSeconds % 60).padStart(2, '0');
  const studyTimeValue = document.querySelector('.timer-container__study-time-value');
  if (studyTimeValue) {
    studyTimeValue.textContent = `${hrs}:${min}:${sec}`;
  }
}

// ページ読み込み時
window.addEventListener('DOMContentLoaded', displayTotalStudyTime);
