// ===== おやすみクマさん - メインアプリケーション =====

document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initClock();
  initTabs();
  initBearMessages();
  initReminder();
  initTrivia();
  initBreathing();
  initBGM();
  initDiary();
});

// ===== 星空背景 =====
function initStars() {
  const container = document.getElementById('stars-container');
  const count = 60;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
    star.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(star);
  }
}

// ===== 時計 =====
function initClock() {
  const clockEl = document.getElementById('clock');

  function update() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${h}:${m}:${s}`;
  }

  update();
  setInterval(update, 1000);
  setInterval(updateBearByTime, 60000);
  setTimeout(updateBearByTime, 1000);
}

// ===== タブナビゲーション =====
function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  // localStorageから前回のタブを復元
  const savedTab = localStorage.getItem('kuma-active-tab');
  if (savedTab) {
    const savedBtn = document.querySelector(`.tab-btn[data-tab="${savedTab}"]`);
    if (savedBtn) {
      buttons.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      savedBtn.classList.add('active');
      document.getElementById('tab-' + savedTab).classList.add('active');
    }
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;

      buttons.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById('tab-' + tab).classList.add('active');

      // タブ選択を保存
      localStorage.setItem('kuma-active-tab', tab);
    });
  });
}

// ===== クマさんのメッセージシステム =====
const bearMessages = {
  greeting: [
    'やあ、ややちゃん！僕はクマだよ。正体は言えないんだけど…ややちゃんの睡眠サポート役なんだ。よろしくね！',
    'ややちゃん、こんばんは！僕と一緒に、今日もぐっすり眠れるようにがんばろうね。',
    'ややちゃん、おかえり！僕はいつでもここにいるよ。今夜もちゃんと寝ようね。'
  ],
  earlyEvening: [
    'まだ宵の口だね。ややちゃん、寝る準備は始めてる？お風呂に入ると体が温まって、あとで眠くなるよ。',
    'この時間帯はリラックスタイムにぴったりだよ。ややちゃん、スマホの画面は暗めにしてね。',
    'ややちゃん、今のうちに明日の準備をしておくと、安心して眠れるよ。僕が言うから間違いないよ。'
  ],
  bedtime: [
    'ややちゃん、そろそろ寝る時間だよ！布団に入ろう？僕も一緒に寝るから。',
    'もう遅いよ、ややちゃん。明日のためにも、今日はもうおやすみしよう。ね？',
    'ややちゃん…寝なさいよ！僕、心配になっちゃうんだから。ちゃんと寝てくれないと、僕も眠れないよ。'
  ],
  lateNight: [
    'ややちゃん！！こんな時間まで起きてちゃダメだよ！！寝なさいよ！僕、怒るよ？',
    'ややちゃん、もう限界だよ！体に悪いんだから！今すぐスマホを置いて、目を閉じて！僕がお願いしてるんだよ！',
    'ちょっとややちゃん！なんでまだ起きてるの！？僕が「寝なさいよ！」って言ったら寝るの！寝なさいよ！！',
    'ややちゃん…僕、本当に心配なんだ。睡眠不足は体にも心にもよくないよ。お願いだから、今日はもう寝よう？ね？'
  ],
  veryLate: [
    '……ややちゃん。僕、悲しいよ。こんな時間まで起きてるなんて…。お願い、僕のために寝て？',
    'ややちゃん…もう朝になっちゃうよ？少しでもいいから寝よう。僕がそばにいるから、安心して目を閉じて。',
    '僕ね、ややちゃんが元気でいてくれるのが一番嬉しいんだ。だからお願い…寝てほしいな。寝なさいよ…。'
  ],
  morning: [
    'おはよう、ややちゃん！ちゃんと寝られた？今日も一日がんばろうね。僕は夜までここで待ってるよ。',
    'ややちゃん、おはよう！朝の光を浴びると体内時計がリセットされるんだよ。カーテンを開けてみて！',
    'おはようございます、ややちゃん！今日も素敵な一日になるといいね。夜はちゃんと寝るんだよ？約束！'
  ],
  afternoon: [
    'ややちゃん、お昼だね。15分くらいのお昼寝はいいけど、長すぎると夜に眠れなくなるから気をつけてね。',
    'ややちゃん、こんにちは！今夜ぐっすり眠るために、カフェインは14時までにしておくといいよ。',
    '僕はクマだからいっぱい寝るけど、ややちゃんも今夜はたっぷり寝ようね。'
  ]
};

function getTimeCategory() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 10) return 'morning';
  if (hour >= 10 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 22) return 'earlyEvening';
  if (hour >= 22 && hour < 24) return 'bedtime';
  if (hour >= 0 && hour < 3) return 'lateNight';
  return 'veryLate'; // 3-5時
}

function getRandomMessage(category) {
  const messages = bearMessages[category];
  return messages[Math.floor(Math.random() * messages.length)];
}

function initBearMessages() {
  updateBearByTime();
}

function updateBearByTime() {
  const category = getTimeCategory();
  const bear = document.getElementById('bear');
  const messageEl = document.getElementById('bear-message');
  const greetingEl = document.getElementById('greeting-text');
  const statusIndicator = document.getElementById('status-indicator');
  const statusText = document.getElementById('status-text');

  // クマの表情を変える
  bear.className = '';
  if (category === 'lateNight' || category === 'veryLate') {
    bear.className = 'angry';
  } else if (category === 'bedtime') {
    // 通常表情
  } else if (category === 'morning') {
    bear.className = 'sleepy';
  }

  // メッセージを更新
  messageEl.textContent = getRandomMessage(category);

  // ホーム画面の挨拶を更新
  const greetings = {
    morning: 'おはよう、ややちゃん！今日も一日頑張ろうね。',
    afternoon: 'ややちゃん、まだ昼間だね。夜に備えてリラックスしよう。',
    earlyEvening: 'そろそろ夜だね。寝る準備を始めよう！',
    bedtime: '寝る時間が近づいてるよ。もう寝る準備はできた？',
    lateNight: 'ややちゃん、もう遅いよ！早く寝よう！',
    veryLate: 'ややちゃん…こんな時間だよ…お願い、寝て…'
  };
  if (greetingEl) greetingEl.textContent = greetings[category];

  // ステータス更新
  statusIndicator.className = '';
  if (category === 'morning' || category === 'afternoon') {
    statusText.textContent = '活動時間だよ！夜に向けて元気をためよう。';
  } else if (category === 'earlyEvening') {
    statusIndicator.className = 'warning';
    statusText.textContent = 'そろそろ寝る準備を始める時間だよ。';
  } else if (category === 'bedtime') {
    statusIndicator.className = 'warning';
    statusText.textContent = '就寝時間が近いよ！画面を暗くして、リラックスしよう。';
  } else {
    statusIndicator.className = 'danger';
    statusText.textContent = '遅すぎるよ！今すぐ寝よう！';
  }
}

// ===== 機能1: 就寝リマインダー =====
function initReminder() {
  const input = document.getElementById('bedtime-input');
  const btn = document.getElementById('set-reminder-btn');
  const status = document.getElementById('reminder-status');

  // localStorageから復元
  const saved = localStorage.getItem('kuma-bedtime');
  if (saved) {
    input.value = saved;
    status.textContent = `就寝目標：${saved} に設定されているよ。`;
  }

  btn.addEventListener('click', () => {
    const time = input.value;
    localStorage.setItem('kuma-bedtime', time);
    status.textContent = `就寝目標：${time} に設定したよ！僕が声をかけるからね。`;
    checkReminder();
  });

  // 1分ごとにリマインダーチェック
  setInterval(checkReminder, 60000);
}

function checkReminder() {
  const saved = localStorage.getItem('kuma-bedtime');
  if (!saved) return;

  const now = new Date();
  const [h, m] = saved.split(':').map(Number);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const targetMinutes = h * 60 + m;
  const diff = currentMinutes - targetMinutes;

  if (diff >= 0 && diff <= 5) {
    const messageEl = document.getElementById('bear-message');
    messageEl.textContent = `ややちゃん！${saved}だよ！寝る時間だって自分で決めたでしょ？僕との約束、守ってくれるよね？寝なさいよ！`;
    document.getElementById('bear').className = 'angry';
  }
}

// ===== 機能2: 睡眠豆知識 =====
const triviaList = [
  '人間は人生の約3分の1を寝て過ごすんだよ。つまり、睡眠はそれだけ大事ってこと！僕はクマだからもっと寝るけどね。',
  '寝る前にスマホのブルーライトを浴びると、メラトニンっていう眠りのホルモンが出にくくなるんだ。ややちゃん、気をつけてね。',
  '「寝だめ」は実はあまり効果がないんだよ。毎日同じ時間に寝て起きるのが一番なんだ。僕も規則正しく冬眠するよ。',
  '寝室の温度は16〜20度くらいが最適なんだって。ちょっと涼しいくらいがちょうどいいんだよ。',
  'お風呂は寝る1〜2時間前に入るのがベスト。体温が下がるタイミングで眠くなるんだ。',
  'カフェインの効果は4〜6時間続くんだよ。午後のコーヒーは控えめにね、ややちゃん。',
  'レム睡眠っていう夢を見る時間帯に、脳は記憶を整理してるんだ。だから寝ないと覚えたことも忘れちゃうよ。',
  '朝に日光を15分浴びるだけで、夜の寝つきが良くなるんだ。体内時計がリセットされるからなんだよ。',
  '寝る前の軽いストレッチは、筋肉の緊張をほぐしてリラックスできるよ。僕も寝る前にのびーってするんだ。',
  '睡眠不足だと、甘いものや高カロリーなものが食べたくなるんだって。ちゃんと寝れば、体重管理にもいいんだよ。',
  'ラベンダーの香りにはリラックス効果があるんだよ。枕にスプレーしてみるのもいいかも。',
  '寝る前に「今日良かったこと」を3つ思い出すと、幸せな気持ちで眠れるんだ。ややちゃん、今日は何があった？',
  '実は、靴下を履いて寝ると手足が温まって寝つきが良くなるんだよ。知ってた？',
  '昼寝をするなら15〜20分がベスト。それ以上寝ると深い睡眠に入っちゃって、起きた後ぼーっとしちゃうんだ。',
  '寝る前にホットミルクを飲むと、トリプトファンっていうアミノ酸がメラトニンの材料になって眠りやすくなるよ。'
];

let lastTriviaIndex = -1;

function initTrivia() {
  showTrivia();
  document.getElementById('next-trivia-btn').addEventListener('click', showTrivia);
}

function showTrivia() {
  let index;
  do {
    index = Math.floor(Math.random() * triviaList.length);
  } while (index === lastTriviaIndex && triviaList.length > 1);
  lastTriviaIndex = index;

  const textEl = document.getElementById('trivia-text');
  textEl.style.opacity = '0';
  setTimeout(() => {
    textEl.textContent = triviaList[index];
    textEl.style.opacity = '1';
    textEl.style.transition = 'opacity 0.5s ease';
  }, 200);
}

// ===== 機能3: 4-7-8 呼吸法 =====
let breathingTimer = null;
let breathingRunning = false;

function initBreathing() {
  const btn = document.getElementById('breathing-btn');
  btn.addEventListener('click', toggleBreathing);
}

function toggleBreathing() {
  if (breathingRunning) {
    stopBreathing();
  } else {
    startBreathing();
  }
}

function startBreathing() {
  breathingRunning = true;
  const btn = document.getElementById('breathing-btn');
  btn.textContent = 'やめる';
  const instruction = document.getElementById('breathing-instruction');
  instruction.textContent = '僕と一緒にゆっくり呼吸しよう。リラックスしてね、ややちゃん。';

  runBreathingCycle();
}

function stopBreathing() {
  breathingRunning = false;
  clearTimeout(breathingTimer);

  const circle = document.getElementById('breathing-circle');
  const text = document.getElementById('breathing-text');
  const count = document.getElementById('breathing-count');
  const btn = document.getElementById('breathing-btn');
  const instruction = document.getElementById('breathing-instruction');

  circle.className = '';
  text.textContent = 'スタート';
  count.textContent = '';
  btn.textContent = 'はじめる';
  instruction.textContent = 'おつかれさま。リラックスできたかな？';
}

function runBreathingCycle() {
  if (!breathingRunning) return;
  breathePhase('inhale', '吸って…', 4, () => {
    if (!breathingRunning) return;
    breathePhase('hold', '止めて…', 7, () => {
      if (!breathingRunning) return;
      breathePhase('exhale', '吐いて…', 8, () => {
        if (!breathingRunning) return;
        runBreathingCycle();
      });
    });
  });
}

function breathePhase(phase, label, duration, callback) {
  const circle = document.getElementById('breathing-circle');
  const text = document.getElementById('breathing-text');
  const count = document.getElementById('breathing-count');

  circle.className = phase;
  text.textContent = label;

  let remaining = duration;
  count.textContent = remaining;

  function tick() {
    if (!breathingRunning) return;
    remaining--;
    if (remaining > 0) {
      count.textContent = remaining;
      breathingTimer = setTimeout(tick, 1000);
    } else {
      count.textContent = '';
      callback();
    }
  }

  breathingTimer = setTimeout(tick, 1000);
}

// ===== 機能4: おやすみBGM (Web Audio API) =====
let audioCtx = null;
const activeSounds = {};

function initBGM() {
  const buttons = document.querySelectorAll('.sound-btn');
  const volumeSlider = document.getElementById('volume-slider');
  const stopBtn = document.getElementById('stop-all-btn');

  // localStorageから音量を復元
  const savedVolume = localStorage.getItem('kuma-volume');
  if (savedVolume !== null) {
    volumeSlider.value = savedVolume;
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const sound = btn.dataset.sound;
      if (activeSounds[sound]) {
        stopSound(sound);
        btn.classList.remove('active');
      } else {
        playSound(sound);
        btn.classList.add('active');
      }
    });
  });

  volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    Object.values(activeSounds).forEach(s => {
      if (s.gain) s.gain.gain.value = volume;
    });
    // 音量を保存
    localStorage.setItem('kuma-volume', e.target.value);
  });

  stopBtn.addEventListener('click', () => {
    Object.keys(activeSounds).forEach(stopSound);
    buttons.forEach(b => b.classList.remove('active'));
  });
}

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playSound(type) {
  const ctx = getAudioContext();
  const volume = document.getElementById('volume-slider').value / 100;

  const gainNode = ctx.createGain();
  gainNode.gain.value = volume;
  gainNode.connect(ctx.destination);

  let source;

  switch (type) {
    case 'rain':
      source = createRainSound(ctx, gainNode);
      break;
    case 'wave':
      source = createWaveSound(ctx, gainNode);
      break;
    case 'wind':
      source = createWindSound(ctx, gainNode);
      break;
    case 'fire':
      source = createFireSound(ctx, gainNode);
      break;
  }

  activeSounds[type] = { source, gain: gainNode, ctx };
}

function stopSound(type) {
  const sound = activeSounds[type];
  if (sound) {
    if (sound.source && sound.source.stop) {
      sound.source.stop();
    }
    if (sound.interval) {
      clearInterval(sound.interval);
    }
    if (sound.gain) {
      sound.gain.disconnect();
    }
    delete activeSounds[type];
  }
}

// 雨の音：フィルタリングされたホワイトノイズ
function createRainSound(ctx, gainNode) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 1000;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 8000;

  source.connect(highpass);
  highpass.connect(lowpass);
  lowpass.connect(gainNode);
  source.start();

  return source;
}

// 波の音：ゆったりした音量変化のあるノイズ
function createWaveSound(ctx, gainNode) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 500;

  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.1;

  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.4;

  lfo.connect(lfoGain);
  lfoGain.connect(gainNode.gain);
  lfo.start();

  source.connect(lowpass);
  lowpass.connect(gainNode);
  source.start();

  return source;
}

// 風の音：低周波ノイズ
function createWindSound(ctx, gainNode) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 300;
  bandpass.Q.value = 0.5;

  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.05;

  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 200;

  lfo.connect(lfoGain);
  lfoGain.connect(bandpass.frequency);
  lfo.start();

  source.connect(bandpass);
  bandpass.connect(gainNode);
  source.start();

  return source;
}

// 焚き火の音：パチパチ音
function createFireSound(ctx, gainNode) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 1500;
  bandpass.Q.value = 2;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 3000;

  // パチパチ感を出す
  const crackleLfo = ctx.createOscillator();
  crackleLfo.type = 'sawtooth';
  crackleLfo.frequency.value = 3;

  const crackleGain = ctx.createGain();
  crackleGain.gain.value = 0.3;

  crackleLfo.connect(crackleGain);
  crackleGain.connect(gainNode.gain);
  crackleLfo.start();

  source.connect(bandpass);
  bandpass.connect(lowpass);
  lowpass.connect(gainNode);
  source.start();

  return source;
}

// ===== 機能5: おやすみ日記 =====
function initDiary() {
  // 今日の日付をデフォルトに設定
  const dateInput = document.getElementById('diary-date');
  const today = new Date();
  dateInput.value = today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');

  // 星評価
  let selectedRating = 0;
  const starButtons = document.querySelectorAll('.star-btn');
  starButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedRating = parseInt(btn.dataset.rating);
      starButtons.forEach((b, i) => {
        b.classList.toggle('active', i < selectedRating);
      });
    });
  });

  // 保存
  document.getElementById('save-diary-btn').addEventListener('click', () => {
    const date = document.getElementById('diary-date').value;
    const bedtime = document.getElementById('diary-bedtime').value;
    const waketime = document.getElementById('diary-waketime').value;

    if (!date || !bedtime || !waketime) {
      showBearMessage('ややちゃん、全部の項目を入力してね！日付、寝た時間、起きた時間、全部大事だよ。');
      return;
    }

    const entry = {
      date,
      bedtime,
      waketime,
      rating: selectedRating,
      id: Date.now()
    };

    const diary = getDiary();
    diary.unshift(entry);
    localStorage.setItem('kuma-diary', JSON.stringify(diary));
    renderDiary();

    // フィードバックメッセージ
    let feedback;
    if (selectedRating >= 4) {
      feedback = `${date}の記録を保存したよ！睡眠の質もよかったみたいだね。この調子で続けよう、ややちゃん！`;
    } else if (selectedRating >= 2) {
      feedback = `${date}の記録を保存したよ。もう少し睡眠の質を上げたいね。呼吸法やBGMを試してみて！`;
    } else {
      feedback = `${date}の記録を保存したよ。あまり眠れなかったんだね…。僕が一緒にいるから、今夜はぐっすり寝ようね。`;
    }
    showBearMessage(feedback);

    // フォームをリセット
    selectedRating = 0;
    starButtons.forEach(b => b.classList.remove('active'));
  });

  renderDiary();
}

function getDiary() {
  try {
    return JSON.parse(localStorage.getItem('kuma-diary')) || [];
  } catch {
    return [];
  }
}

function renderDiary() {
  const list = document.getElementById('diary-list');
  const diary = getDiary();

  list.innerHTML = '';

  diary.slice(0, 14).forEach(entry => {
    const el = document.createElement('div');
    el.className = 'diary-entry';

    const stars = entry.rating > 0 ? '⭐'.repeat(entry.rating) : '未評価';

    el.innerHTML = `
      <div class="diary-entry-info">
        <span class="diary-entry-date">${entry.date}</span>
        <span class="diary-entry-time">🛏️ ${entry.bedtime} → ⏰ ${entry.waketime}</span>
      </div>
      <span class="diary-entry-stars">${stars}</span>
      <button class="diary-entry-delete" data-id="${entry.id}" title="削除">✕</button>
    `;

    const deleteBtn = el.querySelector('.diary-entry-delete');
    deleteBtn.addEventListener('click', () => {
      deleteDiaryEntry(entry.id);
    });

    list.appendChild(el);
  });
}

function deleteDiaryEntry(id) {
  let diary = getDiary();
  diary = diary.filter(e => e.id !== id);
  localStorage.setItem('kuma-diary', JSON.stringify(diary));
  renderDiary();
  showBearMessage('記録を消したよ。新しく書き直してもいいからね、ややちゃん。');
}

// ===== ユーティリティ =====
function showBearMessage(message) {
  const messageEl = document.getElementById('bear-message');
  messageEl.style.opacity = '0';
  setTimeout(() => {
    messageEl.textContent = message;
    messageEl.style.opacity = '1';
    messageEl.style.transition = 'opacity 0.4s ease';
  }, 200);
}
