// DOM要素の取得
const settingsPanel = document.getElementById('settings');
const timerDisplayPanel = document.getElementById('timer-display');
const targetDatetimeInput = document.getElementById('target-datetime');
const startButton = document.getElementById('start-button');
const lapButton = document.getElementById('lap-button');
const fullscreenButton = document.getElementById('fullscreen-button');
const resetButton = document.getElementById('reset-button');

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

const lapsList = document.getElementById('laps-list');
const alertSound = document.getElementById('alert-sound');

// 変数の初期化
let countdownInterval;
let targetDate;
let lapCounter = 1;

// ゼロ埋めフォーマット関数
function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

// カウントダウン更新関数
function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        clearInterval(countdownInterval);
        timerDisplayPanel.innerHTML = '<h1>終了！</h1>';
        alertSound.play();
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = formatTime(days);
    hoursEl.textContent = formatTime(hours);
    minutesEl.textContent = formatTime(minutes);
    secondsEl.textContent = formatTime(seconds);
}


// イベントリスナーの設定
startButton.addEventListener('click', () => {
    const targetValue = targetDatetimeInput.value;
    if (!targetValue) {
        alert('日時を設定してください。');
        return;
    }

    targetDate = new Date(targetValue).getTime();
    
    // 3年（1096日）より未来は設定不可とする簡単なバリデーション
    const now = new Date().getTime();
    if (targetDate - now > 1096 * 24 * 60 * 60 * 1000) {
        alert('3年先までの日時を設定してください。');
        return;
    }
    
    if (targetDate < now) {
        alert('未来の日時を設定してください。');
        return;
    }


    settingsPanel.classList.add('hidden');
    timerDisplayPanel.classList.remove('hidden');

    updateCountdown(); // すぐに一度実行して表示
    countdownInterval = setInterval(updateCountdown, 1000);
});

lapButton.addEventListener('click', () => {
    const currentTimerText = `${daysEl.textContent}日 ${hoursEl.textContent}時間 ${minutesEl.textContent}分 ${secondsEl.textContent}秒`;
    const newLap = document.createElement('li');
    newLap.textContent = `ラップ ${lapCounter}: ${currentTimerText}`;
    lapsList.prepend(newLap); // 新しいラップを上に追加
    lapCounter++;
});

fullscreenButton.addEventListener('click', () => {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        document.documentElement.requestFullscreen().catch(err => {
            alert(`フルスクリーンモードにできませんでした: ${err.message} (${err.name})`);
        });
    }
});

resetButton.addEventListener('click', () => {
    // タイマーを停止
    clearInterval(countdownInterval);
    
    // 表示を初期設定画面に戻す
    timerDisplayPanel.classList.add('hidden');
    settingsPanel.classList.remove('hidden');
    
    // ラップをリセット
    lapsList.innerHTML = '';
    lapCounter = 1;

    // タイマー表示をリセット（元のHTML構造に戻す）
    if (!document.getElementById('timer')) {
        timerDisplayPanel.innerHTML = `
            <div id="timer">
                <span id="days">00</span>日
                <span id="hours">00</span>時間
                <span id="minutes">00</span>分
                <span id="seconds">00</span>秒
            </div>
            <div class="controls">
                <button id="lap-button">ラップ</button>
                <button id="fullscreen-button">フルスクリーン</button>
                <button id="reset-button">リセット</button>
            </div>
        `;
    }
});