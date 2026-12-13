(function () {
  "use strict";

  const stages = [
    { name: "數數小島", icon: "🏝️", prize: "🐚", monster: "🦀" },
    { name: "比一比", icon: "⚖️", prize: "🪶", monster: "🐊" },
    { name: "分與合", icon: "🧩", prize: "💎", monster: "🐙" },
    { name: "形狀王國", icon: "🔺", prize: "👑", monster: "🦖" },
    { name: "加法城堡", icon: "🏰", prize: "⭐", monster: "🐲" },
    { name: "減法森林", icon: "🌳", prize: "🍄", monster: "🐺" },
    { name: "數字大山", icon: "⛰️", prize: "🥇", monster: "🦍" },
    { name: "時鐘塔", icon: "🕰️", prize: "⌚", monster: "🦉" },
    { name: "期末大魔王", icon: "🐉", prize: "🏆", monster: "👹" }
  ];
  const storageKey = "grade1-math-adventure";
  const encouragement = ["太棒了！🌟", "答對了，勇者好厲害！💪", "耶！繼續冒險！🎉", "漂亮的一擊！✨"];
  const shapeNames = ["圓形", "三角形", "正方形", "長方形"];
  const shapeClasses = ["circle", "triangle", "square", "rectangle"];
  const fruits = ["🍎", "🍊", "🍇", "🍓", "🍐"];
  const app = document.getElementById("app");
  let state = loadState();
  let current = null;
  let answering = false;
  let audioContext;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const completed = Array.isArray(saved.completed)
        ? saved.completed.filter((id) => Number.isInteger(id) && id >= 0 && id < stages.length)
        : [];
      return { completed, muted: Boolean(saved.muted) };
    } catch (error) {
      return { completed: [], muted: false };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      showMessage("進度暫時無法儲存喔！", "feedback");
    }
  }

  function setSoundButton() {
    const button = document.getElementById("sound-toggle");
    button.textContent = state.muted ? "🔇 音效關" : "🔊 音效開";
    button.setAttribute("aria-label", state.muted ? "開啟音效" : "關閉音效");
  }

  function shuffle(items) {
    return items.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map((entry) => entry[1]);
  }

  function numberOptions(answer, min, max) {
    const distractors = shuffle(Array.from({ length: max - min + 1 }, (_, index) => min + index)
      .filter((value) => value !== answer))
      .sort((first, second) => Math.abs(first - answer) - Math.abs(second - answer))
      .slice(0, 3);
    return shuffle([answer, ...distractors]);
  }

  function stringOptions(answer, pool) {
    return shuffle([answer, ...shuffle(pool.filter((value) => value !== answer)).slice(0, 3)]);
  }

  function emojiRow(count, emoji) {
    return `<span class="emoji-row" aria-label="${count} 個">${emoji.repeat(count) || "（沒有）"}</span>`;
  }

  function makeQuestion(prompt, answer, options, visual, hint) {
    return { prompt, answer: String(answer), options: options.map(String), visual: visual || "", hint };
  }

  function shapeVisual(shape, label) {
    const index = shapeNames.indexOf(shape);
    return `<span class="shape-card" aria-label="${label}"><span class="shape ${shapeClasses[index]}"></span></span>`;
  }

  function clockVisual(time) {
    const hour = time.hour % 12;
    const hourAngle = hour * 30 + (time.half ? 15 : 0);
    const minuteAngle = time.half ? 180 : 0;
    return `<div class="clock" role="img" aria-label="時鐘圖">
      <span class="clock-number n12">12</span><span class="clock-number n3">3</span>
      <span class="clock-number n6">6</span><span class="clock-number n9">9</span>
      <span class="hand minute-hand" style="transform:rotate(${minuteAngle}deg)"></span>
      <span class="hand hour-hand" style="transform:rotate(${hourAngle}deg)"></span>
      <span class="clock-center"></span>
    </div>`;
  }

  function timeText(time) {
    return `${time.hour}點${time.half ? "半" : ""}`;
  }

  function clockOptions(answer, time) {
    const pool = [];
    for (let hour = 1; hour <= 12; hour += 1) {
      pool.push(`${hour}點`, `${hour}點半`);
    }
    const close = [
      `${time.hour}點${time.half ? "" : "半"}`,
      `${time.hour === 12 ? 1 : time.hour + 1}點${time.half ? "半" : ""}`,
      `${time.hour === 1 ? 12 : time.hour - 1}點${time.half ? "半" : ""}`
    ];
    return shuffle([answer, ...shuffle(close.filter((choice) => choice !== answer)).slice(0, 2),
      ...shuffle(pool.filter((choice) => choice !== answer && !close.includes(choice))).slice(0, 1)]);
  }

  function makeClockQuestion() {
    const time = { hour: 1 + Math.floor(Math.random() * 12), half: Math.random() < 0.5 };
    const answer = timeText(time);
    return makeQuestion("時鐘是幾點？", answer, clockOptions(answer, time), clockVisual(time), "看看長針指著哪裡，再讀讀短針喔！🕰️");
  }

  function questionFor(stageId) {
    if (stageId === 8) return mixedQuestion();
    switch (stageId) {
      case 0: {
        const answer = Math.floor(Math.random() * 11);
        const emoji = fruits[Math.floor(Math.random() * fruits.length)];
        return makeQuestion("數一數，有幾個？", answer, numberOptions(answer, 0, 10), emojiRow(answer, emoji), "慢慢數一數，每個都點一次喔！👆");
      }
      case 1: {
        const type = Math.floor(Math.random() * 3);
        if (type === 0) {
          const first = 1 + Math.floor(Math.random() * 9);
          let second = 1 + Math.floor(Math.random() * 9);
          while (second === first) second = 1 + Math.floor(Math.random() * 9);
          const answer = Math.max(first, second);
          const leftEmoji = fruits[Math.floor(Math.random() * fruits.length)];
          const rightEmoji = fruits[(fruits.indexOf(leftEmoji) + 1) % fruits.length];
          const visual = `<span class="compare"><b class="compare-label">左邊</b>${emojiRow(first, leftEmoji)}</span><span class="compare"><b class="compare-label">右邊</b>${emojiRow(second, rightEmoji)}</span>`;
          return makeQuestion("哪一邊的東西比較多？", answer === first ? "左邊" : "右邊", ["左邊", "右邊", "一樣多"], visual, "一邊一邊數，看看哪邊比較多！🔢");
        }
        if (type === 1) {
          const longer = 2 + Math.floor(Math.random() * 6);
          const shorter = 1 + Math.floor(Math.random() * (longer - 1));
          const longerFirst = Math.random() < 0.5;
          const first = longerFirst ? longer : shorter;
          const second = longerFirst ? shorter : longer;
          const visual = `<div class="bars"><span class="compare"><b class="compare-label">A</b><span class="bar" style="width:${first * 18}px"></span></span><span class="compare"><b class="compare-label">B</b><span class="bar" style="width:${second * 18}px"></span></span></div>`;
          return makeQuestion("哪一條比較長？", longerFirst ? "A" : "B", ["A", "B", "一樣長"], visual, "把兩條的起點比一比喔！📏");
        }
        const order = shuffle(["🐸", "🐰", "🐻", "🦊", "🐼"]).slice(0, 4);
        const target = order[2];
        return makeQuestion("從左邊數，第 3 個是誰？", target, order, `<span class="emoji-row">${order.join("　")}</span>`, "用手指從左邊開始數到 3！👆");
      }
      case 2: {
        if (Math.random() < 0.5) {
          const total = 2 + Math.floor(Math.random() * 9);
          const part = Math.floor(Math.random() * (total + 1));
          const answer = total - part;
          const visual = `<span class="emoji-row">${emojiRow(part, "🔵")}　＋　？　＝　${total}</span>`;
          return makeQuestion(`${total} 可以分成 ${part} 和多少？`, answer, numberOptions(answer, 0, total), visual, "想一想，還差幾個才會變成全部？🧩");
        }
        const first = Math.floor(Math.random() * 6);
        const second = Math.floor(Math.random() * (11 - first));
        const answer = first + second;
        return makeQuestion(`${first} 和 ${second} 合起來是多少？`, answer, numberOptions(answer, 0, 10), emojiRow(first, "🟡") + "　" + emojiRow(second, "🔵"), "把兩邊的數量合起來數一數！🤝");
      }
      case 3: {
        const shape = shapeNames[Math.floor(Math.random() * shapeNames.length)];
        const type = Math.floor(Math.random() * 3);
        if (type === 0) {
          return makeQuestion("這是什麼形狀？", shape, shapeNames, shapeVisual(shape, shape), "看看它的邊和角，像哪一種形狀呢？🔎");
        }
        if (type === 1) {
          const target = shapeNames[Math.floor(Math.random() * shapeNames.length)];
          const order = shuffle(shapeNames);
          return makeQuestion(`找出${target}！`, target, shapeNames, order.map((name) => shapeVisual(name, name)).join(""), "仔細看看每個形狀的樣子！👀");
        }
        const target = shapeNames[Math.floor(Math.random() * shapeNames.length)];
        const count = 1 + Math.floor(Math.random() * 4);
        const shapes = shuffle([
          ...Array.from({ length: count }, () => target),
          ...Array.from({ length: 5 - count }, () => {
            const alternatives = shapeNames.filter((name) => name !== target);
            return alternatives[Math.floor(Math.random() * alternatives.length)];
          })
        ]);
        return makeQuestion(`有幾個${target}？`, count, numberOptions(count, 0, 5), shapes.map((name) => shapeVisual(name, name)).join(""), "找到一樣的形狀，慢慢數一數！🔢");
      }
      case 4: {
        const first = Math.floor(Math.random() * 10);
        const second = Math.floor(Math.random() * (11 - first));
        const answer = first + second;
        const emoji = fruits[Math.floor(Math.random() * fruits.length)];
        const visual = `${emojiRow(first, emoji)}　＋　${emojiRow(second, "🍓")}`;
        return makeQuestion(`${first} ＋ ${second} ＝ ？`, answer, numberOptions(answer, 0, 10), visual, "把兩邊的東西合起來數一數！➕");
      }
      case 5: {
        const first = Math.floor(Math.random() * 11);
        const second = Math.floor(Math.random() * (first + 1));
        const answer = first - second;
        return makeQuestion(`${first} － ${second} ＝ ？`, answer, numberOptions(answer, 0, 10), `${emojiRow(first, "🍬")}　拿走 ${second} 個`, "先想想原來有幾個，再拿走看看！➖");
      }
      case 6: {
        const type = Math.floor(Math.random() * 4);
        if (type === 0) {
          const answer = 11 + Math.floor(Math.random() * 20);
          const tens = Math.floor(answer / 10);
          const ones = answer % 10;
          return makeQuestion("數一數，這裡有幾個？", answer, numberOptions(answer, 10, 30), `<div class="tens-ones">${"🟦".repeat(tens)}<span class="dots">${"●".repeat(ones) || ""}</span></div>`, "每一個藍色方塊是 10，再數小圓點！🔟");
        }
        if (type === 1) {
          const first = 10 + Math.floor(Math.random() * 21);
          let second = 10 + Math.floor(Math.random() * 21);
          while (first === second) second = 10 + Math.floor(Math.random() * 21);
          return makeQuestion("哪個數字比較大？", Math.max(first, second), [first, second, "一樣大"], "🔢", "看看十位數，再比一比個位數！👀");
        }
        if (type === 2) {
          const answer = 11 + Math.floor(Math.random() * 18);
          return makeQuestion(`${answer}、${answer + 1}、？、${answer + 3}`, answer + 2, numberOptions(answer + 2, 10, 30), "🔢　🔢　❓　🔢", "數字一個一個往上加 1 喔！⬆️");
        }
        const answer = 10 + Math.floor(Math.random() * 21);
        const placeValue = (number) => `${Math.floor(number / 10)} 個十和 ${number % 10} 個一`;
        return makeQuestion(`${answer} 有幾個十和幾個一？`, placeValue(answer), numberOptions(answer, 10, 30).map(placeValue), "🔟 ＋ 個位數", "一個十就是 10，再看看還有幾個一！🧮");
      }
      case 7:
        return makeClockQuestion();
      default:
        return mixedQuestion();
    }
  }

  function mixedQuestion() {
    const types = [0, 2, 3, 4, 5, 6, 7];
    return questionFor(types[Math.floor(Math.random() * types.length)]);
  }

  function renderMap() {
    current = null;
    const highestUnlocked = state.completed.length ? Math.min(stages.length - 1, Math.max(...state.completed) + 1) : 0;
    const trophies = state.completed.map((id) => `<span title="${stages[id].name}獎品">${stages[id].prize}</span>`).join("");
    app.innerHTML = `<section class="hero"><h1>勇者數學大冒險</h1><p>選一關開始冒險吧！每關有 5 題 🌈</p></section>
      <section class="collection"><h2>🎁 勇者的獎品架</h2><div class="trophies">${trophies || '<span class="empty-trophy">完成關卡就能收集獎品喔！</span>'}</div></section>
      <section class="stage-grid" aria-label="冒險關卡">${stages.map((stage, id) => {
        const complete = state.completed.includes(id);
        const unlocked = id <= highestUnlocked || complete;
        const status = complete ? "✅" : unlocked ? "▶️" : "🔒";
        return `<button type="button" class="stage-button ${complete ? "complete" : ""} ${unlocked ? "" : "locked"}" data-stage="${id}" ${unlocked ? "" : "disabled"}>
          <span class="stage-icon">${stage.icon} ${status}</span><span class="stage-number">第 ${id + 1} 關</span>${stage.name}</button>`;
      }).join("")}</section>
      <div class="map-actions"><button class="reset-button" id="reset-progress" type="button">家長重置進度</button></div>`;
    app.querySelectorAll("[data-stage]").forEach((button) => {
      button.addEventListener("click", () => startStage(Number(button.dataset.stage)));
    });
    document.getElementById("reset-progress").addEventListener("click", resetProgress);
  }

  function startStage(stageId) {
    const unlocked = state.completed.includes(stageId) ||
      stageId <= (state.completed.length ? Math.min(stages.length - 1, Math.max(...state.completed) + 1) : 0);
    if (!unlocked) return;
    current = { stageId, questionIndex: 0, health: 3, monsterHealth: stageId === 8 ? 10 : 5, questions: [], missed: [] };
    current.questions = Array.from({ length: 5 }, () => questionFor(stageId));
    answering = false;
    renderBattle();
  }

  function renderBattle(feedback) {
    if (!current) return;
    const stage = stages[current.stageId];
    const question = current.questions[current.questionIndex];
    const monsterHeartCount = current.stageId === 8 ? 5 : 5;
    app.innerHTML = `<section class="battle-card ${feedback === "attack" ? "attack" : feedback === "counterattack" ? "counterattack" : ""}">
      <div class="battle-top"><button class="back-button" id="back-to-map" type="button">🗺️ 地圖</button><span class="question-count">第 ${current.questionIndex + 1} / 5 題</span></div>
      <h1 class="level-title">${stage.icon} ${stage.name}</h1>
      <div class="combatants"><div><div class="fighter" aria-label="勇者">🦸</div><div class="health" aria-label="${current.health} 滴血">${"❤️".repeat(current.health)}${"🖤".repeat(3 - current.health)}</div><span class="monster-health">勇者</span></div><div class="fight-word">VS</div><div><div class="monster" aria-label="怪獸">${stage.monster}</div><div class="health" aria-label="怪獸生命值">${"💜".repeat(Math.ceil(current.monsterHealth / 2))}</div><span class="monster-health">怪獸 ${current.monsterHealth} 點</span></div></div>
      <div class="question">${question.prompt}</div><div class="visual">${question.visual}</div>
      <div class="answers">${question.options.map((option, id) => `<button type="button" class="answer-button" data-answer="${id}">${option}</button>`).join("")}</div>
      <p class="feedback" id="feedback" role="status">${feedback === "correct" ? encouragement[Math.floor(Math.random() * encouragement.length)] : feedback === "wrong" ? question.hint : ""}</p>
    </section>`;
    document.getElementById("back-to-map").addEventListener("click", renderMap);
    app.querySelectorAll("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer), button));
    });
  }

  function showMessage(message, id) {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  }

  function answerQuestion(optionId, button) {
    if (!current || answering) return;
    const question = current.questions[current.questionIndex];
    const selected = question.options[optionId];
    const buttons = Array.from(app.querySelectorAll("[data-answer]"));
    buttons.forEach((answerButton) => { answerButton.disabled = true; });
    if (selected === question.answer) {
      answering = true;
      button.classList.add("correct");
      playSound("correct");
      current.monsterHealth = Math.max(0, current.monsterHealth - (current.stageId === 8 ? 2 : 1));
      renderBattle("attack");
      window.setTimeout(() => {
        current.questionIndex += 1;
        answering = false;
        if (current.questionIndex === 5) completeStage();
        else renderBattle();
      }, 550);
      return;
    }

    button.classList.add("wrong");
    current.health -= 1;
    current.missed.push({ prompt: question.prompt, answer: question.answer });
    playSound("wrong");
    if (current.health <= 0) {
      window.setTimeout(renderFailure, 450);
      return;
    }
    showMessage(question.hint, "feedback");
    const card = app.querySelector(".battle-card");
    const health = card.querySelector(".health");
    health.textContent = `${"❤️".repeat(current.health)}${"🖤".repeat(3 - current.health)}`;
    health.setAttribute("aria-label", `${current.health} 滴血`);
    card.classList.add("counterattack");
    window.setTimeout(() => {
      buttons.forEach((answerButton) => { answerButton.disabled = false; answerButton.classList.remove("wrong"); });
      card.classList.remove("counterattack");
    }, 500);
  }

  function completeStage() {
    const stageId = current.stageId;
    if (!state.completed.includes(stageId)) state.completed.push(stageId);
    state.completed.sort((a, b) => a - b);
    saveState();
    playSound("win");
    current = null;
    const stage = stages[stageId];
    app.innerHTML = `<section class="result-card"><h1>🎉 闖關成功！</h1><p>你打敗了怪獸，得到 ${stage.prize} ${stage.name}獎品！</p><p>勇者太棒了！💖</p><button class="primary-button" id="continue" type="button">回到冒險地圖 🗺️</button></section>`;
    document.getElementById("continue").addEventListener("click", renderMap);
  }

  function renderFailure() {
    if (!current) return;
    const missed = current.missed.map((item) => `<p>❓ ${item.prompt}<br>✅ 正確答案：${item.answer}</p>`).join("");
    app.innerHTML = `<section class="result-card"><h1>再試一次！💪</h1><p>勇者需要休息一下。這些題目可以再看看喔：</p><div class="missed-list">${missed}</div><button class="primary-button" id="retry-stage" type="button">重打這一關 🔁</button><button class="secondary-button" id="failure-map" type="button">回到地圖 🗺️</button></section>`;
    document.getElementById("retry-stage").addEventListener("click", () => startStage(current.stageId));
    document.getElementById("failure-map").addEventListener("click", renderMap);
  }

  function resetProgress() {
    if (!window.confirm("確定要清除所有過關紀錄和獎品嗎？")) return;
    state.completed = [];
    saveState();
    renderMap();
  }

  function playSound(kind) {
    if (state.muted) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext = audioContext || new AudioContextClass();
      const notes = kind === "win" ? [523, 659, 784, 1047] : kind === "wrong" ? [220, 180] : [659, 880];
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = audioContext.currentTime + index * (kind === "win" ? 0.15 : 0.08);
        oscillator.type = kind === "win" ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.13, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.24);
      });
    } catch (error) {
      return;
    }
  }

  document.getElementById("sound-toggle").addEventListener("click", () => {
    state.muted = !state.muted;
    saveState();
    setSoundButton();
  });
  document.getElementById("home-link").addEventListener("click", (event) => {
    event.preventDefault();
    renderMap();
  });
  setSoundButton();
  renderMap();
}());
