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
  const schoolExams = [
    {
      school: "花蓮明義國小",
      year: "114 學年度",
      publisher: "",
      icon: "🌺",
      questions: [
        ["教室裡有 3 個女生和 8 個男生，女生比男生少幾個人？寫成算式哪一個正確？", ["3＋8", "3－8", "8－3"], "8－3"],
        ["紙卡上的數字比 18 大、比 21 小，不是 19，是多少？", ["20", "17", "19"], "20"],
        ["下面哪個算式的答案和其他的不一樣？", ["5＋3", "6＋4", "10－2"], "6＋4"],
        ["時鐘的長針指著 6，短針指在 12 和 1 中間，是幾點？", ["1 點半", "6 點", "12 點半"], "12 點半"],
        ["一天之內，下面哪一件事最晚發生？", ["上午 8 點到學校", "晚上 7 點吃晚餐", "下午 4 點放學"], "晚上 7 點吃晚餐"],
        ["（改編）籃子裡已經有 17 根紅蘿蔔，要再放進去幾根，才會剛好是 20 根？", ["4 根", "3 根", "2 根"], "3 根"],
        ["26、14、19、30、23 從小排到大，排第一個的是哪個？", ["14", "19", "23"], "14"],
        ["按照順序：30、29、□、□，第一個□是多少？", ["28", "27", "31"], "28"],
        ["按照順序：□、□、□、18、17，第一個□是多少？", ["21", "20", "19"], "21"],
        ["聖誕老公公的袋子裡原來有 5 份禮物，送出去 3 份，還剩下幾份？", ["2 份", "3 份", "8 份"], "2 份"],
        ["桌上有 2 個盒子，第 1 盒有 7 個銅鑼燒，第 2 盒沒有銅鑼燒，合起來有幾個？", ["7 個", "9 個", "2 個"], "7 個"],
        ["冰箱裡有 4 瓶果汁、2 瓶紅茶和 6 瓶牛奶，果汁比牛奶少幾瓶？", ["2 瓶", "4 瓶", "10 瓶"], "2 瓶"],
        ["籃子裡有 8 條藍繩子，又放進去 2 條白繩子，現在有幾條繩子？", ["10 條", "6 條", "8 條"], "10 條"],
        ["0＋8＝？", ["8", "0", "80"], "8"],
        ["6－6＝？", ["0", "6", "12"], "0"]
      ]
    },
    {
      school: "花蓮吉安國小",
      year: "114 學年度",
      publisher: "康軒版",
      icon: "🏫",
      questions: [
        ["遊戲區原本有 8 個人，走掉了 2 個人，還剩下幾個人？", ["6 人", "10 人", "8 人"], "6 人"],
        ["可可有 8 個吉星點章，安安有 5 個，安安比可可少幾個？", ["3 個", "13 個", "5 個"], "3 個"],
        ["教室裡原本有 3 個人，又進來了 6 個人，現在共有幾個人？", ["9 人", "3 人", "6 人"], "9 人"],
        ["午餐有 10 個學生排隊盛飯，其中 3 個人已經盛好了，還沒盛好飯的有幾個人？", ["7 人", "13 人", "3 人"], "7 人"],
        ["哪一件事情花的時間比較長？", ["上課", "下課"], "上課"],
        ["（改編）下面哪個數比 13 大？", ["15", "11", "13"], "15"],
        ["5＋2＝？", ["7", "3", "10"], "7"],
        ["10－3＝？", ["7", "13", "3"], "7"],
        ["9＋0＝？", ["9", "0", "90"], "9"],
        ["7－7＝？", ["0", "7", "14"], "0"]
      ]
    },
    {
      school: "彰化路上國小",
      year: "109 學年度",
      publisher: "南一版",
      icon: "🌼",
      questions: [
        ["桌子上沒有東西，請問桌子上有幾個布丁？", ["0 個", "6 個", "9 個"], "0 個"],
        ["香香下午 6 點吃晚餐，1 小時之前在練習插花，她下午幾點在練習插花？", ["5 點", "6 點", "7 點"], "5 點"],
        ["排隊買花，前面排了 5 個人，她排在第幾個？", ["第 6 個", "第 5 個", "第 4 個"], "第 6 個"],
        ["16、18、30 裡面，最大的數是哪一個？", ["30", "18", "16"], "30"],
        ["△ △ ▲ △ △ △ △ ○ △，從左邊數起，塗黑色的是第幾個圖形？", ["第 3 個", "第 2 個", "第 8 個"], "第 3 個"],
        ["△ △ ▲ △ △ △ △ ○ △，從左邊數起，第幾個圖形的形狀和其他的不一樣？", ["第 8 個", "第 3 個", "第 9 個"], "第 8 個"],
        ["下面哪個算式的答案是 10？", ["5＋5", "9－3", "8－5"], "5＋5"],
        ["小忍有 7 本書，姊姊又給了她 3 本書，現在共有幾本書？", ["10 本", "4 本", "7 本"], "10 本"],
        ["蜜璃 1 天做 4 個蛋糕，2 天總共做了幾個蛋糕？", ["8 個", "6 個", "4 個"], "8 個"],
        ["教室裡有 9 個人，有 4 個人是女生，其他是男生，男生有幾人？", ["5 人", "13 人", "4 人"], "5 人"],
        ["籃子裡有 7 個蘋果，吃掉 2 個，還剩下幾個蘋果？", ["5 個", "9 個", "2 個"], "5 個"]
      ]
    },
    {
      school: "彰化村上國小",
      year: "111 學年度",
      publisher: "南一版",
      icon: "🌷",
      questions: [
        ["小琴上午 8 點起床，再過 1 小時是幾點？", ["9 點", "7 點", "8 點"], "9 點"],
        ["貝兒下午 3 點吃點心，1 小時之前是幾點？", ["2 點", "4 點", "3 點"], "2 點"],
        ["下面哪個算式的答案是 5？", ["4＋2", "7－4", "2＋3"], "2＋3"],
        ["下面哪個算式的答案是 7？", ["6＋3", "9－7", "7－0"], "7－0"],
        ["下面哪個算式的答案是 10？", ["8＋2", "3＋5", "10－1"], "8＋2"],
        ["小玉有 5 個布丁，小喬有 4 個布丁，兩人共有幾個？", ["9 個", "1 個", "20 個"], "9 個"],
        ["一包巧克力有 3 塊，買了兩包，共有幾塊巧克力？", ["6 塊", "5 塊", "3 塊"], "6 塊"],
        ["花瓶裡共有 8 朵花，5 朵是紅玫瑰，剩下的是黃玫瑰，黃玫瑰有幾朵？", ["3 朵", "13 朵", "5 朵"], "3 朵"],
        ["花輪有 9 顆蘋果和 4 顆桃子，蘋果比桃子多幾顆？", ["5 顆", "13 顆", "4 顆"], "5 顆"],
        ["花瓶裡本來沒有花，媽媽插進 8 朵花，現在共有幾朵花？", ["8 朵", "0 朵", "80 朵"], "8 朵"],
        ["奶奶有 4 個布丁，有 7 個人要吃，一人吃一個布丁，不夠幾個布丁？", ["3 個", "11 個", "4 個"], "3 個"],
        ["爸爸採了 3 顆蘋果，媽媽採了 7 顆蘋果，兩人共採了幾顆蘋果？", ["10 顆", "4 顆", "7 顆"], "10 顆"],
        ["下面哪一個容易滾動？", ["球", "方盒", "書"], "球"],
        ["下面哪一個只有平平的面？", ["方盒", "球", "圓罐"], "方盒"]
      ]
    },
    {
      school: "花蓮吉安國小",
      year: "113 學年度",
      publisher: "康軒版",
      icon: "🎄",
      questions: [
        ["26 和 16，哪一個比較大？", ["26", "16"], "26"],
        ["15 和 22，哪一個比較大？", ["22", "15"], "22"],
        ["按照順序：20、19、□、□、16，第一個□是多少？", ["18", "17", "21"], "18"],
        ["按照順序：26、27、□、□、□，第一個□是多少？", ["28", "25", "30"], "28"],
        ["按照順序：□、20、21、□、□，第一個□是多少？", ["19", "18", "22"], "19"],
        ["哪一個活動花的時間比較長？", ["上課時間", "下課時間"], "上課時間"],
        ["哪一個活動花的時間比較短？", ["洗澡時間", "洗臉時間"], "洗臉時間"],
        ["上午 8 點鐘、下午 11 點半、下午 3 點鐘、上午 5 點半，哪一個時間最早？", ["上午 5 點半", "上午 8 點鐘", "下午 3 點鐘"], "上午 5 點半"],
        ["上午 8 點鐘、下午 11 點半、下午 3 點鐘、上午 5 點半，哪一個時間最晚？", ["下午 11 點半", "下午 3 點鐘", "上午 8 點鐘"], "下午 11 點半"],
        ["曉亮折聖誕老公公紙偶用了 7 張色紙，折麋鹿紙偶用了 3 張色紙，一共用了幾張色紙？", ["10 張", "4 張", "7 張"], "10 張"],
        ["一盒雞蛋有 10 顆，奶奶做南瓜派用掉了 7 顆蛋，還剩下幾顆雞蛋？", ["3 顆", "17 顆", "7 顆"], "3 顆"],
        ["義賣玩具箱裡有 9 顆紅球、6 顆黃球和 4 顆藍球，藍球比紅球少幾顆？", ["5 顆", "13 顆", "4 顆"], "5 顆"],
        ["圖書館裡有 8 個小朋友在看書，還有 2 個小朋友在借書，圖書館裡共有幾個小朋友？", ["10 個", "6 個", "8 個"], "10 個"],
        ["媽媽租了 3 輛成人自行車和 5 輛兒童自行車，一共租了幾輛車？", ["8 輛", "2 輛", "15 輛"], "8 輛"],
        ["每個人可以免費租借 10 輛車，媽媽已經租了 8 輛，還能再免費租借幾輛？", ["2 輛", "18 輛", "8 輛"], "2 輛"],
        ["4＋3＝？", ["7", "1", "12"], "7"],
        ["1＋9＝？", ["10", "8", "19"], "10"],
        ["7－5＝？", ["2", "12", "5"], "2"],
        ["10－3＝？", ["7", "13", "3"], "7"],
        ["2＋7＝？", ["9", "5", "27"], "9"]
      ]
    },
    {
      school: "高雄市鳳山區忠孝國小",
      year: "113 學年度",
      icon: "🏫",
      questions: [
        ["袋子裡有 15 顆糖果和 13 顆巧克力，15 顆比 13 顆多還是少？", ["多", "少"], "多"],
        ["15 比 13 大還是小？", ["大", "小"], "大"],
        ["13 比 15 大還是小？", ["小", "大"], "小"],
        ["冰櫃裡有 4 盒草莓冰淇淋和 5 盒香蕉冰淇淋，合起來有幾盒冰淇淋？", ["9 盒", "1 盒", "20 盒"], "9 盒"],
        ["小彥射氣球，第一次沒有射破，第二次射破了 4 顆，兩次一共射破了幾顆氣球？", ["4 顆", "0 顆", "8 顆"], "4 顆"],
        ["公車上原有 4 個人，又上來了 6 個人，現在公車上有幾個人？", ["10 人", "2 人", "46 人"], "10 人"],
        ["大野狼抓了 6 隻小羊，跑走 6 隻，還剩下幾隻小羊？", ["0 隻", "6 隻", "12 隻"], "0 隻"],
        ["小晴從書包裡拿走 3 本書後，書包裡還有 2 本書，小晴的書包裡原來有幾本書？", ["5 本", "1 本", "6 本"], "5 本"],
        ["花圃中原有 4 隻蜜蜂在採花蜜，又飛來 1 隻蝴蝶和 2 隻蜜蜂，花圃中全部有幾隻蜜蜂在採花蜜？", ["6 隻", "7 隻", "4 隻"], "6 隻"],
        ["桌上有 7 杯水，3 個小朋友每人喝掉 1 杯，桌上還剩下幾杯水？", ["4 杯", "10 杯", "3 杯"], "4 杯"],
        ["教室裡有 9 張椅子，來了 4 個小朋友，每個人坐一張椅子，還有幾張椅子沒人坐？", ["5 張", "13 張", "4 張"], "5 張"],
        ["（改編）時鐘的長針指著 6，短針指在 9 和 10 中間，是幾點？", ["9 點半", "6 點", "10 點半"], "9 點半"]
      ]
    },
    {
      school: "高雄市三民區博愛國小",
      year: "108 學年度",
      icon: "💖",
      questions: [
        ["袋子裡有 7 顆栗子，拿走 3 顆，還剩下幾顆？", ["4 顆", "5 顆", "10 顆"], "4 顆"],
        ["排隊時前面有 28 個人，排在第幾位？", ["第 29 位", "第 27 位", "第 30 位"], "第 29 位"],
        ["19、26、30，哪一個數最大？", ["30", "19", "26"], "30"],
        ["（改編）池塘裡有 5 隻白鵝，池塘外有 4 隻白鵝，一共有幾隻白鵝？", ["9 隻", "7 隻", "8 隻"], "9 隻"],
        ["（改編）有 8 顆蛋，打破了 3 顆，還剩下幾顆完整的蛋？", ["5 顆", "6 顆", "4 顆"], "5 顆"],
        ["2、8、3 這三個數中，哪兩個合起來是 10？", ["2 和 8", "2 和 3", "8 和 3"], "2 和 8"],
        ["從 30 開始倒數，哪個數會先數到？", ["25", "27"], "27"],
        ["從 1 開始往後數，哪個數會先數到？", ["19", "15"], "15"],
        ["下面哪個算式的答案是 6？", ["4＋2", "6＋1", "0＋5"], "4＋2"],
        ["25、8、17 之中，哪些數比 20 小？", ["8 和 17", "25", "8、17、25"], "8 和 17"],
        ["2＋5＝？", ["7", "6", "8"], "7"],
        ["6＋3＝？", ["9", "8", "10"], "9"],
        ["9＋1＝？", ["10", "9", "8"], "10"],
        ["（改編）2 個十和 3 個一合起來是多少？", ["23", "32", "13"], "23"],
        ["（改編）時鐘現在是 4 點，長針已經轉了兩圈才到 4 點，原來是幾點？", ["2 點", "6 點", "4 點"], "2 點"],
        ["有 4 顆糖果，又拿來 6 顆，一共有幾顆糖果？", ["10 顆", "9 顆", "8 顆"], "10 顆"],
        ["2＋7 顆糖果一共有幾顆？", ["9 顆", "10 顆", "5 顆"], "9 顆"],
        ["停車場原有 10 輛車，開走 4 輛，還剩下幾輛？", ["6 輛", "14 輛", "4 輛"], "6 輛"],
        ["昨天抓到 7 隻寶可夢，今天抓到 0 隻，兩天一共抓到幾隻？", ["7 隻", "0 隻", "70 隻"], "7 隻"],
        ["有 13 輛汽車和 11 輛卡車，哪一種車比較少？", ["卡車", "汽車", "一樣多"], "卡車"],
        ["（改編）帽子店有 9 頂帽子，賣掉 5 頂，還剩下幾頂？", ["4 頂", "14 頂", "5 頂"], "4 頂"],
        ["（改編）兩個盤子分別有 5 顆和 2 顆蘋果，一共有幾顆？", ["7 顆", "3 顆", "10 顆"], "7 顆"],
        ["琪琪下午 4 點放學、4 點半去游泳、6 點半吃晚餐，哪件事最晚？", ["吃晚餐", "放學", "游泳"], "吃晚餐"],
        ["放學後、寫功課、睡覺，哪件事最先發生？", ["放學後", "寫功課", "睡覺"], "放學後"]
      ]
    }
  ];
  const storageKey = "grade1-math-adventure";
  const schoolStorageKey = "grade1-school-exam-progress";
  const encouragement = ["太棒了！🌟", "答對了，勇者好厲害！💪", "耶！繼續冒險！🎉", "漂亮的一擊！✨"];
  const shapeNames = ["圓形", "三角形", "正方形", "長方形"];
  const shapeClasses = ["circle", "triangle", "square", "rectangle"];
  const fruits = ["🍎", "🍊", "🍇", "🍓", "🍐"];
  const stickerChoices = ["🌈", "🦄", "🐱", "🌟", "🍓", "🚀"];
  const app = document.getElementById("app");
  let state = loadState();
  let schoolState = loadSchoolState();
  let current = null;
  let answering = false;
  let audioContext;
  let battleToken = 0;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const completed = Array.isArray(saved.completed)
        ? saved.completed.filter((id) => Number.isInteger(id) && id >= 0 && id < stages.length)
        : [];
      return {
        completed,
        muted: Boolean(saved.muted),
        ratings: normalizeRatings(saved.ratings, stages.length),
        inventory: normalizeInventory(saved.inventory),
        availableChests: normalizeChests(saved.availableChests),
        nextChestId: normalizeNextChestId(saved.nextChestId, saved.availableChests),
        lastChestReward: normalizeReward(saved.lastChestReward),
        activeRun: normalizeRun(saved.activeRun, "stage")
      };
    } catch (error) {
      return { completed: [], muted: false, ratings: {}, inventory: emptyInventory(), availableChests: [], nextChestId: 1, lastChestReward: null, activeRun: null };
    }
  }

  function loadSchoolState() {
    try {
      const saved = JSON.parse(localStorage.getItem(schoolStorageKey) || "{}");
      const completed = Array.isArray(saved.completed)
        ? saved.completed.filter((id) => Number.isInteger(id) && id >= 0 && id < schoolExams.length)
        : [];
      return {
        completed,
        ratings: normalizeRatings(saved.ratings, schoolExams.length),
        inventory: normalizeInventory(saved.inventory),
        availableChests: normalizeChests(saved.availableChests),
        nextChestId: normalizeNextChestId(saved.nextChestId, saved.availableChests),
        lastChestReward: normalizeReward(saved.lastChestReward),
        activeRun: normalizeRun(saved.activeRun, "school")
      };
    } catch (error) {
      return { completed: [], ratings: {}, inventory: emptyInventory(), availableChests: [], nextChestId: 1, lastChestReward: null, activeRun: null };
    }
  }

  function normalizeRatings(value, count) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value)
      .filter(([id, stars]) => /^\d+$/.test(id) && Number(id) < count &&
        Number.isInteger(stars) && stars >= 1 && stars <= 3));
  }

  function emptyInventory() {
    return { coins: 0, stars: 0, stickers: {} };
  }

  function normalizeInventory(value) {
    const inventory = emptyInventory();
    if (!value || typeof value !== "object" || Array.isArray(value)) return inventory;
    inventory.coins = Number.isInteger(value.coins) && value.coins >= 0 ? value.coins : 0;
    inventory.stars = Number.isInteger(value.stars) && value.stars >= 0 ? value.stars : 0;
    if (value.stickers && typeof value.stickers === "object" && !Array.isArray(value.stickers)) {
      stickerChoices.forEach((sticker) => {
        const quantity = value.stickers[sticker];
        if (Number.isInteger(quantity) && quantity > 0) inventory.stickers[sticker] = quantity;
      });
    }
    return inventory;
  }

  function normalizeChests(value) {
    if (!Array.isArray(value)) return [];
    return value.map((chest) => Number.isInteger(chest)
      ? { id: chest }
      : chest && Number.isInteger(chest.id) && chest.id >= 0 ? { id: chest.id } : null)
      .filter(Boolean)
      .filter((chest, index, list) => list.findIndex((entry) => entry.id === chest.id) === index);
  }

  function normalizeNextChestId(value, chests) {
    const maximum = Array.isArray(chests)
      ? chests.reduce((max, chest) => Math.max(max, Number.isInteger(chest) ? chest : chest?.id || 0), 0)
      : 0;
    return Number.isInteger(value) && value > maximum ? value : maximum + 1;
  }

  function normalizeReward(value) {
    if (!value || typeof value !== "object" || !Number.isInteger(value.coins) ||
      !Number.isInteger(value.stars) || !stickerChoices.includes(value.sticker)) return null;
    return {
      coins: Math.max(0, value.coins),
      stars: Math.max(0, value.stars),
      sticker: value.sticker,
      stickerCount: Number.isInteger(value.stickerCount) && value.stickerCount > 0 ? value.stickerCount : 1
    };
  }

  function normalizeRun(run, mode) {
    if (!run || run.mode !== mode || !Array.isArray(run.questions) ||
      !Number.isInteger(run.questionCount) || run.questionCount < 1 ||
      run.questions.length !== run.questionCount ||
      !Number.isInteger(run.questionIndex) || run.questionIndex < 0 ||
      run.questionIndex > run.questionCount) return null;
    const validId = mode === "stage"
      ? Number.isInteger(run.stageId) && run.stageId >= 0 && run.stageId < stages.length
      : Number.isInteger(run.examId) && run.examId >= 0 && run.examId < schoolExams.length;
    if (!validId) return null;
    const checkpointIndex = Number.isInteger(run.checkpointIndex)
      ? Math.max(0, Math.min(run.questionIndex, run.checkpointIndex)) : 0;
    return {
      ...run,
      health: Number.isInteger(run.health) ? Math.max(0, Math.min(3, run.health)) : 3,
      monsterHealth: Number.isInteger(run.monsterHealth) ? Math.max(0, run.monsterHealth) : run.questionCount,
      correctCount: Number.isInteger(run.correctCount) && run.correctCount >= 0
        ? run.correctCount : run.questionIndex,
      missed: Array.isArray(run.missed) ? run.missed.filter((item) =>
        item && typeof item.prompt === "string" && typeof item.answer === "string") : [],
      segmentMissed: Array.isArray(run.segmentMissed) ? run.segmentMissed.filter((item) =>
        item && typeof item.prompt === "string" && typeof item.answer === "string") : [],
      failureMissed: Array.isArray(run.failureMissed) ? run.failureMissed.filter((item) =>
        item && typeof item.prompt === "string" && typeof item.answer === "string") : [],
      mistakes: Number.isInteger(run.mistakes) && run.mistakes >= 0 ? run.mistakes : 0,
      streak: Number.isInteger(run.streak) && run.streak >= 0 ? run.streak : 0,
      bestStreak: Number.isInteger(run.bestStreak) && run.bestStreak >= 0 ? run.bestStreak : 0,
      pendingChests: Array.isArray(run.pendingChests)
        ? run.pendingChests.filter((id) => Number.isInteger(id) && id > 0) : [],
      reaction: "idle",
      checkpointIndex: Math.floor(checkpointIndex / 7) * 7
    };
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      showMessage("進度暫時無法儲存喔！", "feedback");
    }
  }

  function saveSchoolState() {
    try {
      localStorage.setItem(schoolStorageKey, JSON.stringify(schoolState));
    } catch (error) {
      showMessage("進度暫時無法儲存喔！", "feedback");
    }
  }

  function saveRun() {
    if (!current) return;
    if (current.mode === "school") {
      schoolState.activeRun = current;
      saveSchoolState();
    } else {
      state.activeRun = current;
      saveState();
    }
  }

  function schoolHint(prompt) {
    if (prompt.includes("花的時間比較長")) {
      return "想一想上課和下課通常各持續多久喔！⏰";
    }
    if (prompt.includes("時間") || /\d\s*點/.test(prompt) || prompt.includes("時鐘") || prompt.includes("小時")) {
      return "想一想時鐘的長針和短針，或時間怎麼往前、往後喔！🕰️";
    }
    if (prompt.includes("形狀") || prompt.includes("滾動") || prompt.includes("平平的面")) {
      return "想想看這個形狀的面和平常摸起來的樣子喔！🔺";
    }
    if (prompt.includes("順序") || prompt.includes("排") || prompt.includes("第幾")) {
      return "從左到右慢慢數，或看看數字怎麼排隊喔！👆";
    }
    if (prompt.includes("算式")) {
      return "把每個算式算一算，再找符合題目的那一個喔！🧮";
    }
    if (prompt.includes("少") || prompt.includes("不夠") || prompt.includes("還剩")) {
      return "把兩邊數量排在一起比一比，看看差多少或剩多少喔！🔢";
    }
    return "先找出題目給的數量，再想想要合起來、拿走，還是比較喔！🌟";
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
    battleToken += 1;
    current = null;
    const highestUnlocked = state.completed.length ? Math.min(stages.length - 1, Math.max(...state.completed) + 1) : 0;
    const trophies = state.completed.map((id) => `<span title="${stages[id].name}獎品">${stages[id].prize}</span>`).join("");
    app.innerHTML = `<section class="hero"><h1>勇者數學大冒險</h1><p>選一關開始冒險吧！每關有 5 題 🌈</p></section>
      <section class="collection"><h2>🎁 勇者的獎品架</h2><div class="trophies">${trophies || '<span class="empty-trophy">完成關卡就能收集獎品喔！</span>'}</div></section>
      ${inventoryPanel()}
      ${state.activeRun ? `<section class="resume-card"><h2>📌 冒險還在等你！</h2><p>${stages[state.activeRun.stageId].name}・第 ${Math.min(state.activeRun.questionIndex + 1, state.activeRun.questionCount)} / ${state.activeRun.questionCount} 題</p><button class="primary-button" id="continue-run" type="button">繼續冒險 ▶️</button><button class="secondary-button" id="restart-run" type="button">從頭再來 🔄</button></section>` : ""}
      <section class="stage-grid" aria-label="冒險關卡">${stages.map((stage, id) => {
        const complete = state.completed.includes(id);
        const unlocked = id <= highestUnlocked || complete;
        const status = complete ? "✅" : unlocked ? "▶️" : "🔒";
        return `<button type="button" class="stage-button ${complete ? "complete" : ""} ${unlocked ? "" : "locked"}" data-stage="${id}" ${unlocked ? "" : "disabled"}>
          <span class="stage-icon">${stage.icon} ${status}</span><span class="stage-number">第 ${id + 1} 關</span>${stage.name}${state.ratings[id] ? `<span class="stage-rating">${"⭐".repeat(state.ratings[id])}</span>` : ""}</button>`;
      }).join("")}</section>
      <div class="school-entry"><button class="primary-button" id="school-exams" type="button">🏫 各校期末考題</button></div>
      <div class="map-actions"><button class="reset-button" id="reset-progress" type="button">家長重置進度</button></div>`;
    app.querySelectorAll("[data-stage]").forEach((button) => {
      button.addEventListener("click", () => startStage(Number(button.dataset.stage)));
    });
    const continueButton = document.getElementById("continue-run");
    if (continueButton) continueButton.addEventListener("click", () => continueRun("stage"));
    const restartButton = document.getElementById("restart-run");
    if (restartButton) restartButton.addEventListener("click", () => startStage(state.activeRun.stageId));
    bindChestButtons();
    document.getElementById("school-exams").addEventListener("click", renderSchoolMap);
    document.getElementById("reset-progress").addEventListener("click", resetProgress);
  }

  function renderSchoolMap() {
    battleToken += 1;
    current = null;
    app.innerHTML = `<section class="hero"><h1>🏫 各校期末考題</h1><p>選一份考古題來挑戰吧！加油！💪</p></section>
      ${inventoryPanel()}
      ${schoolState.activeRun ? `<section class="resume-card"><h2>📌 考題還沒完成喔！</h2><p>${schoolExams[schoolState.activeRun.examId].school}・第 ${Math.min(schoolState.activeRun.questionIndex + 1, schoolState.activeRun.questionCount)} / ${schoolState.activeRun.questionCount} 題</p><button class="primary-button" id="continue-school-run" type="button">繼續作答 ▶️</button><button class="secondary-button" id="restart-school-run" type="button">從頭再來 🔄</button></section>` : ""}
      <section class="school-grid" aria-label="學校期末考題">${schoolExams.map((exam, id) => {
        const complete = schoolState.completed.includes(id);
        return `<button type="button" class="school-button ${complete ? "complete" : ""}" data-exam="${id}">
          <span class="stage-icon">${exam.icon} ${complete ? "✅" : "📄"}</span>
          <span class="school-name">${exam.school}</span>
          <span class="school-year">${exam.year}${exam.publisher ? `・${exam.publisher}` : ""}期末考</span>
          <span class="school-count">${exam.questions.length} 題${complete ? "・已完成 🌟" : ""}</span>
          ${schoolState.ratings[id] ? `<span class="stage-rating">${"⭐".repeat(schoolState.ratings[id])}</span>` : ""}
        </button>`;
      }).join("")}</section>
      <div class="map-actions"><button class="secondary-button" id="school-home" type="button">回到冒險地圖 🗺️</button></div>`;
    app.querySelectorAll("[data-exam]").forEach((button) => {
      button.addEventListener("click", () => startSchoolExam(Number(button.dataset.exam)));
    });
    const continueButton = document.getElementById("continue-school-run");
    if (continueButton) continueButton.addEventListener("click", () => continueRun("school"));
    const restartButton = document.getElementById("restart-school-run");
    if (restartButton) restartButton.addEventListener("click", () => startSchoolExam(schoolState.activeRun.examId));
    bindChestButtons();
    document.getElementById("school-home").addEventListener("click", renderMap);
  }

  function inventoryPanel() {
    const coins = state.inventory.coins + schoolState.inventory.coins;
    const stars = state.inventory.stars + schoolState.inventory.stars;
    const stickers = {};
    stickerChoices.forEach((sticker) => {
      stickers[sticker] = (state.inventory.stickers[sticker] || 0) +
        (schoolState.inventory.stickers[sticker] || 0);
    });
    const stickerText = stickerChoices
      .filter((sticker) => stickers[sticker] > 0)
      .map((sticker) => `${sticker} × ${stickers[sticker]}`)
      .join("　") || "還沒有貼紙喔！";
    const chestButtons = [
      ...state.availableChests.map((chest) => ({ mode: "stage", ...chest })),
      ...schoolState.availableChests.map((chest) => ({ mode: "school", ...chest }))
    ].map((chest) => `<button class="secondary-button claim-chest" data-mode="${chest.mode}" data-chest="${chest.id}" type="button">開啟寶箱 🎁</button>`).join("");
    const lastReward = state.lastChestReward || schoolState.lastChestReward;
    const rewardMessage = lastReward
      ? `<p class="chest-reward">🎉 寶箱得到 🪙 ${lastReward.coins}、⭐ ${lastReward.stars}、${lastReward.sticker} × ${lastReward.stickerCount}！</p>`
      : "";
    return `<section class="collection treasure-collection"><h2>🎁 寶箱獎勵收藏</h2>
      <p>🪙 金幣：${coins}　⭐ 星星：${stars}</p><p>貼紙：${stickerText}</p>
      ${chestButtons ? `<p>🎁 有 ${state.availableChests.length + schoolState.availableChests.length} 個寶箱等你開！</p>${chestButtons}` : '<p>答對題目有機會遇見寶箱喔！✨</p>'}
      ${rewardMessage}</section>`;
  }

  function bindChestButtons() {
    app.querySelectorAll(".claim-chest").forEach((button) => {
      button.addEventListener("click", () => claimChest(button.dataset.mode, Number(button.dataset.chest)));
    });
  }

  function victoryChestButtons(mode) {
    const collection = mode === "school" ? schoolState : state;
    return collection.availableChests.map((chest) =>
      `<button class="primary-button victory-chest" data-victory-chest="${chest.id}" type="button">開啟寶箱 🎁</button>`).join("");
  }

  function bindVictoryChestButtons(mode, rerender) {
    app.querySelectorAll(".victory-chest").forEach((button) => {
      button.addEventListener("click", () =>
        claimChest(mode, Number(button.dataset.victoryChest), rerender));
    });
  }

  function startStage(stageId) {
    const unlocked = state.completed.includes(stageId) ||
      stageId <= (state.completed.length ? Math.min(stages.length - 1, Math.max(...state.completed) + 1) : 0);
    if (!unlocked) return;
    battleToken += 1;
    current = {
      mode: "stage", stageId, questionIndex: 0, questionCount: 5, health: 3, monsterHealth: 5,
      checkpointIndex: 0, correctCount: 0, streak: 0, bestStreak: 0, mistakes: 0,
      questions: [], missed: [], segmentMissed: [], failureMissed: [], pendingChests: [], reaction: "idle"
    };
    current.questions = Array.from({ length: 5 }, () => questionFor(stageId));
    answering = false;
    saveRun();
    renderBattle();
  }

  function startSchoolExam(examId) {
    const exam = schoolExams[examId];
    if (!exam) return;
    battleToken += 1;
    current = {
      mode: "school",
      examId,
      questionIndex: 0,
      questionCount: exam.questions.length,
      health: 3,
      monsterHealth: exam.questions.length,
      checkpointIndex: 0,
      correctCount: 0,
      streak: 0,
      bestStreak: 0,
      mistakes: 0,
      questions: exam.questions.map(([prompt, options, answer]) => ({
        prompt,
        options: shuffle(options),
        answer,
        visual: "",
        hint: schoolHint(prompt),
        source: `${exam.school} ${exam.year}${exam.publisher ? `・${exam.publisher}` : ""}期末考`
      })),
      missed: [],
      segmentMissed: [],
      failureMissed: [],
      pendingChests: [],
      reaction: "idle"
    };
    answering = false;
    saveRun();
    renderBattle();
  }

  function continueRun(mode) {
    const savedRun = mode === "school" ? schoolState.activeRun : state.activeRun;
    if (!savedRun || savedRun.mode !== mode) return;
    battleToken += 1;
    current = savedRun;
    current.reaction = "idle";
    answering = false;
    if (current.health <= 0) {
      renderFailure();
    } else if (current.questionIndex >= current.questionCount) {
      if (mode === "school") completeSchoolExam();
      else completeStage();
    } else {
      renderBattle();
    }
  }

  function createChestOpportunity(mode) {
    const collection = mode === "school" ? schoolState : state;
    const chest = { id: collection.nextChestId };
    collection.nextChestId += 1;
    collection.availableChests.push(chest);
    current.pendingChests.push(chest.id);
  }

  function claimChest(mode, id, afterClaim) {
    const collection = mode === "school" ? schoolState : state;
    const chestIndex = collection.availableChests.findIndex((chest) => chest.id === id);
    if (chestIndex < 0) return;
    const reward = {
      coins: 5 + Math.floor(Math.random() * 16),
      stars: 1 + Math.floor(Math.random() * 3),
      sticker: stickerChoices[Math.floor(Math.random() * stickerChoices.length)],
      stickerCount: 1 + Math.floor(Math.random() * 3)
    };
    collection.availableChests.splice(chestIndex, 1);
    collection.inventory.coins += reward.coins;
    collection.inventory.stars += reward.stars;
    collection.inventory.stickers[reward.sticker] =
      (collection.inventory.stickers[reward.sticker] || 0) + reward.stickerCount;
    collection.lastChestReward = reward;
    if (current && current.mode === mode) {
      current.pendingChests = current.pendingChests.filter((chestId) => chestId !== id);
    }
    if (collection.activeRun) {
      collection.activeRun.pendingChests = collection.activeRun.pendingChests.filter((chestId) => chestId !== id);
    }
    if (mode === "school") saveSchoolState();
    else saveState();
    playSound("win");
    if (afterClaim) afterClaim();
    else if (mode === "school") renderSchoolMap();
    else renderMap();
  }

  function earnedStars(run) {
    if (run.mistakes === 0) return 3;
    return run.mistakes <= Math.floor(run.questionCount / 4) ? 2 : 1;
  }

  function renderBattle(feedback) {
    if (!current) return;
    const schoolMode = current.mode === "school";
    const exam = schoolMode ? schoolExams[current.examId] : null;
    const stage = schoolMode
      ? { name: exam.school, icon: exam.icon, monster: "🐲" }
      : stages[current.stageId];
    const question = current.questions[Math.min(current.questionIndex, current.questionCount - 1)];
    const remainingQuestions = Math.max(0, current.questionCount - current.questionIndex);
    const progress = Math.round((current.questionIndex / current.questionCount) * 100);
    const nextCheckpoint = (Math.floor(current.correctCount / 7) + 1) * 7;
    const checkpointText = nextCheckpoint <= current.questionCount
      ? `答對 ${nextCheckpoint - current.correctCount} 題就能補滿愛心！🏫`
      : "勇者加油，快完成這一關了！🌟";
    const activeCollection = schoolMode ? schoolState : state;
    const chestMarkup = activeCollection.availableChests
      .filter((chest) => current.pendingChests.includes(chest.id))
      .map((chest) => `<button class="chest-button" type="button" data-open-chest="${chest.id}">🎁 點我開寶箱！</button>`)
      .join("");
    const heroEmoji = current.reaction === "hero-hurt" ? "😣" : current.reaction === "hero-happy" ? "🦸‍♀️" : "🦸";
    const monsterEmoji = current.reaction === "monster-hit" ? "😵" : current.reaction === "monster-cheer" ? "😈" : stage.monster;
    const statusMessage = current.announcement || (current.streak >= 2 ? `🔥 連續答對 ${current.streak} 題！` : "");
    app.innerHTML = `<section class="battle-card ${feedback === "attack" ? "attack" : feedback === "counterattack" ? "counterattack" : ""}">
      <div class="battle-top"><button class="back-button" id="back-to-map" type="button">${schoolMode ? "🏫 題目列表" : "🗺️ 地圖"}</button><span class="question-count">第 ${Math.min(current.questionIndex + 1, current.questionCount)} / ${current.questionCount} 題</span></div>
      <h1 class="level-title">${stage.icon} ${stage.name}</h1>
      ${schoolMode ? `<p class="exam-source">📄 題目來源：${question.source}</p>` : ""}
      <div class="progress-wrap"><div class="progress-label"><span>冒險進度</span><span>${progress}%・${current.questionIndex} / ${current.questionCount} 題完成</span></div><div class="progress-track" role="progressbar" aria-label="冒險進度" aria-valuemin="0" aria-valuemax="${current.questionCount}" aria-valuenow="${current.questionIndex}"><span class="progress-fill" style="width:${progress}%"></span></div></div>
      <div class="checkpoint-note">${checkpointText}</div>
      ${chestMarkup ? `<div class="battle-chests" aria-label="找到的寶箱">${chestMarkup}</div>` : ""}
      <div class="combatants"><div><div class="fighter" aria-label="勇者">${heroEmoji}</div><div class="health" aria-label="${current.health} 滴血">${"❤️".repeat(current.health)}${"🖤".repeat(3 - current.health)}</div><span class="monster-health">勇者</span></div><div class="fight-word">VS</div><div><div class="monster" aria-label="怪獸">${monsterEmoji}</div><div class="monster-hearts" aria-label="還有 ${remainingQuestions} 題">${remainingQuestions ? "💜".repeat(remainingQuestions) : "♡"}</div><span class="monster-health">怪獸・還有 ${remainingQuestions} 題</span></div></div>
      <div class="streak-display" aria-live="polite">${current.streak > 0 ? `🔥 連對 ${current.streak} 題！` : "✨ 勇者出發！"} <span>最高連對 ${current.bestStreak} 題</span></div>
      <div class="question">${question.prompt}</div>${question.visual ? `<div class="visual">${question.visual}</div>` : ""}
      <div class="answers">${question.options.map((option, id) => `<button type="button" class="answer-button" data-answer="${id}" ${answering ? "disabled" : ""}>${option}</button>`).join("")}</div>
      <p class="feedback" id="feedback" role="status">${feedback === "correct" ? (current.announcement || encouragement[Math.floor(Math.random() * encouragement.length)]) : feedback === "wrong" ? question.hint : statusMessage}</p>
    </section>`;
    document.getElementById("back-to-map").addEventListener("click", () => {
      saveRun();
      if (schoolMode) renderSchoolMap();
      else renderMap();
    });
    app.querySelectorAll("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer), button));
    });
    app.querySelectorAll("[data-open-chest]").forEach((button) => {
      button.addEventListener("click", () => claimChest(current.mode, Number(button.dataset.openChest), renderBattle));
    });
  }

  function showMessage(message, id) {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  }

  function answerQuestion(optionId, button) {
    if (!current || answering) return;
    const activeBattle = current;
    const token = ++battleToken;
    const question = current.questions[current.questionIndex];
    const selected = question.options[optionId];
    const buttons = Array.from(app.querySelectorAll("[data-answer]"));
    buttons.forEach((answerButton) => { answerButton.disabled = true; });
    if (selected === question.answer) {
      answering = true;
      current.streak += 1;
      current.bestStreak = Math.max(current.bestStreak, current.streak);
      current.correctCount += 1;
      current.questionIndex += 1;
      current.monsterHealth = Math.max(0, current.questionCount - current.questionIndex);
      current.reaction = "monster-hit";
      if (current.mode === "school" && current.correctCount % 7 === 0) {
        current.checkpointIndex = current.questionIndex;
        current.health = 3;
        current.segmentMissed = [];
        current.announcement = "🏫 檢查點到了！愛心補滿，繼續加油！❤️";
      } else {
        current.announcement = current.streak >= 2 ? `🔥 連對 ${current.streak} 題！太厲害了！` : "答對了！怪獸被打中啦！💥";
      }
      current.reaction = current.questionIndex >= current.questionCount ? "hero-happy" : "monster-hit";
      if (Math.random() < 0.2) createChestOpportunity(current.mode);
      playSound("correct");
      saveRun();
      renderBattle("attack");
      window.setTimeout(() => {
        if (battleToken !== token || current !== activeBattle) return;
        answering = false;
        current.reaction = "idle";
        current.announcement = "";
        saveRun();
        if (current.questionIndex === current.questionCount) {
          if (current.mode === "school") completeSchoolExam();
          else completeStage();
        } else renderBattle();
      }, 550);
      return;
    }

    button.classList.add("wrong");
    current.health = Math.max(0, current.health - 1);
    current.mistakes += 1;
    current.streak = 0;
    current.reaction = "hero-hurt";
    const missedQuestion = { prompt: question.prompt, answer: question.answer };
    if (!current.segmentMissed.some((item) => item.prompt === missedQuestion.prompt)) {
      current.segmentMissed.push(missedQuestion);
    }
    if (!current.missed.some((item) => item.prompt === missedQuestion.prompt)) {
      current.missed.push(missedQuestion);
    }
    playSound("wrong");
    saveRun();
    if (current.health <= 0) {
      current.failureMissed = current.segmentMissed.slice();
      saveRun();
      window.setTimeout(() => {
        if (battleToken === token && current === activeBattle) renderFailure();
      }, 450);
      return;
    }
    showMessage(question.hint, "feedback");
    const card = app.querySelector(".battle-card");
    const health = card.querySelector(".health");
    health.textContent = `${"❤️".repeat(current.health)}${"🖤".repeat(3 - current.health)}`;
    health.setAttribute("aria-label", `${current.health} 滴血`);
    card.querySelector(".fighter").textContent = "😣";
    card.querySelector(".monster").textContent = "😈";
    card.classList.add("counterattack");
    window.setTimeout(() => {
      if (battleToken !== token || current !== activeBattle) return;
      current.reaction = "idle";
      saveRun();
      buttons.forEach((answerButton) => { answerButton.disabled = false; answerButton.classList.remove("wrong"); });
      card.classList.remove("counterattack");
    }, 500);
  }

  function completeStage() {
    if (!current || current.mode !== "stage") return;
    const finishedRun = current;
    const stageId = finishedRun.stageId;
    if (!state.completed.includes(stageId)) state.completed.push(stageId);
    state.completed.sort((a, b) => a - b);
    state.ratings[stageId] = Math.max(state.ratings[stageId] || 0, earnedStars(finishedRun));
    state.activeRun = null;
    saveState();
    playSound("win");
    battleToken += 1;
    current = null;
    const stage = stages[stageId];
    const stars = "⭐".repeat(state.ratings[stageId]);
    const renderResult = () => {
      app.innerHTML = `<section class="result-card victory-card"><div class="fireworks" aria-hidden="true">🎆 ✨ 🎇 ✨ 🎆</div><div class="victory-hero" aria-label="開心的勇者">🦸‍♀️🎉</div><h1>🎉 闖關成功！</h1><p>你打敗了怪獸 ${stage.monster}，得到 ${stage.prize} ${stage.name}獎品！</p><p class="star-rating" aria-label="目前最佳 ${state.ratings[stageId]} 顆星">${stars}</p><p>勇者太棒了！💖 累積答錯 ${finishedRun.mistakes} 次</p>
        ${victoryChestButtons("stage")}
        <button class="secondary-button" id="continue" type="button">回到冒險地圖 🗺️</button></section>`;
      bindVictoryChestButtons("stage", renderResult);
      document.getElementById("continue").addEventListener("click", renderMap);
    };
    renderResult();
  }

  function completeSchoolExam() {
    if (!current || current.mode !== "school") return;
    const finishedRun = current;
    const examId = finishedRun.examId;
    const exam = schoolExams[examId];
    if (!schoolState.completed.includes(examId)) schoolState.completed.push(examId);
    schoolState.completed.sort((a, b) => a - b);
    schoolState.ratings[examId] = Math.max(schoolState.ratings[examId] || 0, earnedStars(finishedRun));
    schoolState.activeRun = null;
    saveSchoolState();
    playSound("win");
    battleToken += 1;
    current = null;
    const renderResult = () => {
      app.innerHTML = `<section class="result-card victory-card"><div class="fireworks" aria-hidden="true">🎆 ✨ 🎇 ✨ 🎆</div><div class="victory-hero" aria-label="開心的勇者">🦸‍♀️🎉</div><h1>🎉 挑戰成功！</h1><p>你完成了 ${exam.school} ${exam.year}期末考！</p><p>勇者太棒了！獲得考古題達成徽章 🏅💖</p><p class="star-rating" aria-label="目前最佳 ${schoolState.ratings[examId]} 顆星">${"⭐".repeat(schoolState.ratings[examId])}</p><p>累積答錯 ${finishedRun.mistakes} 次</p>
        ${victoryChestButtons("school")}
        <button class="secondary-button" id="continue" type="button">回到學校題目列表 🏫</button></section>`;
      bindVictoryChestButtons("school", renderResult);
      document.getElementById("continue").addEventListener("click", renderSchoolMap);
    };
    renderResult();
  }

  function renderFailure() {
    if (!current) return;
    battleToken += 1;
    answering = false;
    current.failureMissed = current.failureMissed.length ? current.failureMissed : current.segmentMissed.slice();
    saveRun();
    const failedBattle = current;
    const reviewItems = failedBattle.mode === "school" ? failedBattle.failureMissed : failedBattle.missed;
    const missed = reviewItems.map((item) => `<p>❓ ${item.prompt}<br>✅ 正確答案：${item.answer}</p>`).join("");
    const mapText = failedBattle.mode === "school" ? "回到題目列表 🏫" : "回到地圖 🗺️";
    const retryControls = failedBattle.mode === "school"
      ? `<button class="primary-button" id="retry-checkpoint" type="button">補滿愛心，從檢查點再試 🔁</button><button class="secondary-button" id="restart-run" type="button">從頭再來 🌱</button>`
      : `<button class="primary-button" id="retry-stage" type="button">重打這一關 🔁</button>`;
    app.innerHTML = `<section class="result-card"><h1>${failedBattle.mode === "school" ? "休息一下，再出發！💪" : "再試一次！💪"}</h1><p>愛心用完了。先看看答錯的題目喔：</p>${failedBattle.mode === "school" ? `<p>從第 ${failedBattle.checkpointIndex + 1} 題檢查點繼續喔！</p>` : ""}<div class="missed-list">${missed || "<p>這一段沒有需要複習的題目，補滿愛心再試試！💖</p>"}</div>${retryControls}<button class="secondary-button" id="failure-map" type="button">${mapText}</button></section>`;
    const checkpointRetry = document.getElementById("retry-checkpoint");
    if (checkpointRetry) checkpointRetry.addEventListener("click", () => {
      if (current !== failedBattle) return;
      current.questionIndex = current.checkpointIndex;
      current.correctCount = current.checkpointIndex;
      current.monsterHealth = current.questionCount - current.questionIndex;
      current.health = 3;
      current.segmentMissed = [];
      current.failureMissed = [];
      current.reaction = "idle";
      current.announcement = "檢查點重新出發！加油！🏫";
      answering = false;
      saveRun();
      renderBattle();
    });
    const restart = document.getElementById("restart-run");
    if (restart) restart.addEventListener("click", () => startSchoolExam(failedBattle.examId));
    const stageRetry = document.getElementById("retry-stage");
    if (stageRetry) stageRetry.addEventListener("click", () => startStage(failedBattle.stageId));
    document.getElementById("failure-map").addEventListener("click", failedBattle.mode === "school" ? renderSchoolMap : renderMap);
  }

  function resetProgress() {
    if (!window.confirm("確定要清除所有冒險與學校考題的過關紀錄和獎品嗎？")) return;
    state.completed = [];
    state.ratings = {};
    state.inventory = emptyInventory();
    state.availableChests = [];
    state.nextChestId = 1;
    state.lastChestReward = null;
    state.activeRun = null;
    schoolState.completed = [];
    schoolState.ratings = {};
    schoolState.inventory = emptyInventory();
    schoolState.availableChests = [];
    schoolState.nextChestId = 1;
    schoolState.lastChestReward = null;
    schoolState.activeRun = null;
    saveState();
    saveSchoolState();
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
