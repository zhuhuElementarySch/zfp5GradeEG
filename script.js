// 依據「四五年級英語重點.docx」編寫的單字與互動對話資料庫
const LESSON_DATA = {
  g4: {
    label: "四年級",
    units: [
      {
        id: "g4-u3",
        title: "Unit 3: Be Honest（失物招領）",
        vocab: [
          { en: "book", zh: "書本" },
          { en: "eraser", zh: "橡皮擦" },
          { en: "marker", zh: "麥克筆" },
          { en: "ruler", zh: "尺" },
          { en: "pen", zh: "原子筆" },
          { en: "pencil", zh: "鉛筆" },
          { en: "storybook", zh: "故事書" },
          { en: "ax", zh: "斧頭" },
          { en: "hope", zh: "希望" },
          { en: "hop", zh: "單腳跳" },
          { en: "rob", zh: "搶奪" }
        ],
        dialogues: [
          { speaker: "A", en: "Is this your ruler?", zh: "這是你的尺嗎？" },
          { speaker: "B", en: "No, it's not.", zh: "不，不是我的。" },
          { speaker: "A", en: "It's not my pencil. Is this your eraser?", zh: "這不是我的鉛筆。這是你的橡皮擦嗎？" },
          { speaker: "B", en: "No. It's your eraser.", zh: "不是。那是你的橡皮擦。" },
          { speaker: "A", en: "Is this your ax?", zh: "這是你的斧頭嗎？" },
          { speaker: "B", en: "No, it's not. Let's take them to the lost and found.", zh: "不，不是。我們把它們拿到失物招領處吧。" }
        ]
      },
      {
        id: "g4-u4",
        title: "Unit 4: Earthquake（地震避難）",
        vocab: [
          { en: "in", zh: "在…裡面" },
          { en: "on", zh: "在…上面" },
          { en: "under", zh: "在…下面" },
          { en: "box", zh: "盒子" },
          { en: "chair", zh: "椅子" },
          { en: "desk", zh: "書桌" },
          { en: "cut", zh: "切" },
          { en: "duck", zh: "鴨子" },
          { en: "cute", zh: "可愛的" },
          { en: "cube", zh: "立方體" }
        ],
        dialogues: [
          { speaker: "A", en: "Where is my school bag?", zh: "我的書包在哪裡？" },
          { speaker: "B", en: "It's on the chair.", zh: "它在椅子上面。" },
          { speaker: "A", en: "Where's the eraser?", zh: "橡皮擦在哪裡？" },
          { speaker: "B", en: "It's under the chair.", zh: "它在椅子下面。" },
          { speaker: "A", en: "Oh! Earthquake! Get under the desk!", zh: "喔！地震了！快躲到桌子下面！" },
          { speaker: "B", en: "Drop, cover, hold on!", zh: "趴下、掩護、穩住！" }
        ]
      }
    ]
  },
  g5: {
    label: "五年級",
    units: [
      {
        id: "g5-u3",
        title: "Unit 3: A Fun Day（快樂的一天）",
        vocab: [
          { en: "Monday", zh: "星期一" },
          { en: "Tuesday", zh: "星期二" },
          { en: "Wednesday", zh: "星期三" },
          { en: "Thursday", zh: "星期四" },
          { en: "Friday", zh: "星期五" },
          { en: "Saturday", zh: "星期六" },
          { en: "Sunday", zh: "星期日" },
          { en: "hole", zh: "洞" },
          { en: "mole", zh: "鼴鼠" },
          { en: "goat", zh: "山羊" },
          { en: "boat", zh: "小船" },
          { en: "snow", zh: "雪" },
          { en: "yellow", zh: "黃色" }
        ],
        dialogues: [
          { speaker: "A", en: "Is it Sunday today?", zh: "今天是星期日嗎？" },
          { speaker: "B", en: "No, it isn't.", zh: "不，不是。" },
          { speaker: "A", en: "What day is today?", zh: "今天是星期幾？" },
          { speaker: "B", en: "It's Monday. It's a holiday.", zh: "今天是星期一。是假日。" },
          { speaker: "A", en: "The zoo is closed today. Where can we go?", zh: "動物園今天休館。我們可以去哪裡？" },
          { speaker: "B", en: "Let's go to the park.", zh: "我們去公園吧。" },
          { speaker: "A", en: "It's raining. Let's go home.", zh: "下雨了。我們回家吧。" },
          { speaker: "B", en: "We can have a good time, rain or shine. It's a fun day.", zh: "不管晴天雨天，我們都可以玩得很開心。真是快樂的一天。" }
        ]
      },
      {
        id: "g5-u4",
        title: "Unit 4: My Favorite Subject（最喜歡的科目）",
        vocab: [
          { en: "art", zh: "美術" },
          { en: "Chinese", zh: "國語" },
          { en: "English", zh: "英語" },
          { en: "math", zh: "數學" },
          { en: "music", zh: "音樂" },
          { en: "PE", zh: "體育" },
          { en: "science", zh: "自然" },
          { en: "social studies", zh: "社會" },
          { en: "cute", zh: "可愛的" },
          { en: "tube", zh: "管子" },
          { en: "flute", zh: "長笛" },
          { en: "blue", zh: "藍色" },
          { en: "glue", zh: "膠水" },
          { en: "fruit", zh: "水果" },
          { en: "suit", zh: "西裝" }
        ],
        dialogues: [
          { speaker: "A", en: "What's your favorite subject?", zh: "你最喜歡的科目是什麼？" },
          { speaker: "B", en: "My favorite subject is English.", zh: "我最喜歡的科目是英語。" },
          { speaker: "A", en: "I love math.", zh: "我喜歡數學。" },
          { speaker: "B", en: "You have PE class on Tuesday.", zh: "你星期二有體育課。" },
          { speaker: "A", en: "I also have cooking class on Tuesday. That's my favorite class too.", zh: "我星期二也有烹飪課。那也是我最喜歡的課。" }
        ]
      }
    ]
  }
};

// 狀態變數
let currentGrade = "g4";
let currentUnitIndex = 0;
let currentMode = "listen"; // "listen" | "roleplay"
let showZh = true;
let speechRate = 0.9;
let roleplayStep = 1;
let isPlayingAll = false;

// DOM 元素
const unitTabs = document.getElementById("unitTabs");
const vocabGrid = document.getElementById("vocabGrid");
const dialogueTitle = document.getElementById("dialogueTitle");
const chatBox = document.getElementById("chatBox");
const rateRange = document.getElementById("rateRange");
const rateValue = document.getElementById("rateValue");
const toggleZhBtn = document.getElementById("toggleZhBtn");
const playAllBtn = document.getElementById("playAllBtn");
const roleHint = document.getElementById("roleHint");
const roleplayActions = document.getElementById("roleplayActions");
const nextStepBtn = document.getElementById("nextStepBtn");
const restartRoleplayBtn = document.getElementById("restartRoleplayBtn");

// 語音合成函式
function speakText(text, speaker = "A", onEnd = null) {
  if (!("speechSynthesis" in window)) {
    alert("您的瀏覽器不支援語音朗讀功能，請改用 Chrome 或 Edge。");
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = speechRate;
  // 讓角色 A 與 B 語調略有不同，更容易分辨對話
  utter.pitch = speaker === "A" ? 1.05 : 0.92;

  if (onEnd) {
    utter.onend = onEnd;
    utter.onerror = onEnd;
  }
  window.speechSynthesis.speak(utter);
}

// 取得目前單元物件
function getCurrentUnit() {
  return LESSON_DATA[currentGrade].units[currentUnitIndex];
}

// 渲染單元頁籤
function renderUnitTabs() {
  const units = LESSON_DATA[currentGrade].units;
  unitTabs.innerHTML = "";
  units.forEach((unit, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "unit-btn" + (idx === currentUnitIndex ? " active" : "");
    btn.textContent = unit.title;
    btn.addEventListener("click", () => {
      stopAllSpeech();
      currentUnitIndex = idx;
      roleplayStep = 1;
      renderAll();
    });
    unitTabs.appendChild(btn);
  });
}

// 渲染單字區
function renderVocab() {
  const unit = getCurrentUnit();
  vocabGrid.innerHTML = "";
  unit.vocab.forEach((item) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "vocab-chip";
    chip.innerHTML = `🔊 <strong>${item.en}</strong> <span class="zh-inline ${showZh ? "" : "hidden"}">${item.zh}</span>`;
    chip.addEventListener("click", () => speakText(item.en, "A"));
    vocabGrid.appendChild(chip);
  });
}

// 渲染對話區
function renderDialogue() {
  const unit = getCurrentUnit();
  dialogueTitle.textContent = unit.title;
  chatBox.innerHTML = "";

  const visibleCount = currentMode === "roleplay" ? roleplayStep : unit.dialogues.length;
  const list = unit.dialogues.slice(0, visibleCount);

  list.forEach((line, idx) => {
    const row = document.createElement("div");
    row.className = `message-row ${line.speaker === "A" ? "speaker-a" : "speaker-b"}`;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = line.speaker;

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.dataset.index = idx;
    bubble.innerHTML = `
      <div class="en-text"><span class="speak-icon">🔊</span>${line.en}</div>
      <div class="zh-text ${showZh ? "" : "hidden"}">${line.zh}</div>
    `;
    bubble.addEventListener("click", () => {
      clearSpeakingHighlight();
      bubble.classList.add("speaking");
      speakText(line.en, line.speaker, () => bubble.classList.remove("speaking"));
    });

    row.appendChild(avatar);
    row.appendChild(bubble);
    chatBox.appendChild(row);
  });

  // 控制角色扮演提示與按鈕
  const isRoleplay = currentMode === "roleplay";
  roleHint.hidden = !isRoleplay;
  roleplayActions.hidden = !isRoleplay;
  if (isRoleplay) {
    nextStepBtn.disabled = roleplayStep >= unit.dialogues.length;
    nextStepBtn.textContent =
      roleplayStep >= unit.dialogues.length ? "對話全部完成！" : "下一句對話 ➜";
  }
}

function clearSpeakingHighlight() {
  document.querySelectorAll(".bubble.speaking").forEach((el) => el.classList.remove("speaking"));
}

function stopAllSpeech() {
  isPlayingAll = false;
  window.speechSynthesis.cancel();
  clearSpeakingHighlight();
  playAllBtn.textContent = "▶ 播放整段對話";
}

// 依序播放整段對話
function playAllDialogues() {
  if (isPlayingAll) {
    stopAllSpeech();
    return;
  }
  const unit = getCurrentUnit();
  const lines = currentMode === "roleplay" ? unit.dialogues.slice(0, roleplayStep) : unit.dialogues;
  let i = 0;
  isPlayingAll = true;
  playAllBtn.textContent = "⏹ 停止播放";

  function playNext() {
    if (!isPlayingAll || i >= lines.length) {
      stopAllSpeech();
      return;
    }
    const bubbles = chatBox.querySelectorAll(".bubble");
    clearSpeakingHighlight();
    if (bubbles[i]) {
      bubbles[i].classList.add("speaking");
      bubbles[i].scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    speakText(lines[i].en, lines[i].speaker, () => {
      i += 1;
      setTimeout(playNext, 350);
    });
  }
  playNext();
}

function renderAll() {
  renderUnitTabs();
  renderVocab();
  renderDialogue();
}

// 事件綁定
document.querySelectorAll(".grade-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    stopAllSpeech();
    document.querySelectorAll(".grade-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentGrade = btn.dataset.grade;
    currentUnitIndex = 0;
    roleplayStep = 1;
    renderAll();
  });
});

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    stopAllSpeech();
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
    roleplayStep = 1;
    renderDialogue();
    if (currentMode === "roleplay") {
      const firstLine = getCurrentUnit().dialogues[0];
      if (firstLine) speakText(firstLine.en, firstLine.speaker);
    }
  });
});

rateRange.addEventListener("input", () => {
  speechRate = parseFloat(rateRange.value);
  rateValue.textContent = speechRate.toFixed(1);
});

toggleZhBtn.addEventListener("click", () => {
  showZh = !showZh;
  toggleZhBtn.textContent = showZh ? "隱藏中文" : "顯示中文";
  renderVocab();
  renderDialogue();
});

playAllBtn.addEventListener("click", playAllDialogues);

nextStepBtn.addEventListener("click", () => {
  const unit = getCurrentUnit();
  if (roleplayStep < unit.dialogues.length) {
    roleplayStep += 1;
    renderDialogue();
    const currentLine = unit.dialogues[roleplayStep - 1];
    speakText(currentLine.en, currentLine.speaker);
  }
});

restartRoleplayBtn.addEventListener("click", () => {
  stopAllSpeech();
  roleplayStep = 1;
  renderDialogue();
  const firstLine = getCurrentUnit().dialogues[0];
  if (firstLine) speakText(firstLine.en, firstLine.speaker);
});

// 初始化
renderAll();
