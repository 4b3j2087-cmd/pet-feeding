// 毛孩資料
const pets = [
    {
        id: "cat",
        name: "咪咪",
        emoji: "🐱",
        age: "2歲",
        size: "小型",
        desc: "愛撒嬌的小貓咪",
        feed: 40,
        unsafeFoods: ["洋蔥", "蒜頭", "巧克力", "葡萄", "酒精"]
    },
    {
        id: "dog",
        name: "旺旺",
        emoji: "🐶",
        age: "3歲",
        size: "中型",
        desc: "活力滿滿的小狗狗",
        feed: 60,
        unsafeFoods: ["巧克力", "葡萄", "葡萄乾", "洋蔥", "木糖醇"]
    },
    {
        id: "rabbit",
        name: "雪球",
        emoji: "🐰",
        age: "1歲",
        size: "小型",
        desc: "喜歡蹦蹦跳跳的兔兔",
        feed: 25,
        unsafeFoods: ["巧克力", "酪梨", "洋蔥", "蒜頭", "加工食品"]
    },
    {
        id: "parrot",
        name: "彩彩",
        emoji: "🦜",
        age: "4歲",
        size: "中型",
        desc: "聰明又愛學說話的鸚鵡",
        feed: 20,
        unsafeFoods: ["酪梨", "巧克力", "咖啡", "酒精", "洋蔥"]
    },
    {
        id: "tortoise",
        name: "龜龜",
        emoji: "🐢",
        age: "8歲",
        size: "中型",
        desc: "從容悠閒的陸龜",
        feed: 30,
        unsafeFoods: ["酪梨", "洋蔥", "蒜頭", "巧克力", "加工食品"]
    },
    {
        id: "hamster",
        name: "小米",
        emoji: "🐹",
        age: "6月",
        size: "迷你",
        desc: "喜歡囤糧的小倉鼠",
        feed: 10,
        unsafeFoods: ["巧克力", "洋蔥", "蒜頭", "酒精", "含糖零食"]
    },
    {
        id: "goldfish",
        name: "金金",
        emoji: "🐟",
        age: "1歲",
        size: "小型",
        desc: "優雅游泳的金魚",
        feed: 10,
        unsafeFoods: ["巧克力", "餅乾", "麵包", "過鹹食物", "加工食品"]
    },
    {
        id: "chameleon",
        name: "變變",
        emoji: "🦎",
        age: "2歲",
        size: "小型",
        desc: "會變換心情顏色的變色龍",
        feed: 15,
        unsafeFoods: ["螢火蟲", "農藥昆蟲", "來路不明的野生昆蟲"]
    },
    {
        id: "fox",
        name: "小狐",
        emoji: "🦊",
        age: "3歲",
        size: "中型",
        desc: "機靈敏捷的小狐狸",
        feed: 50,
        unsafeFoods: ["巧克力", "葡萄", "洋蔥", "蒜頭", "木糖醇"]
    },
    {
        id: "guinea-pig",
        name: "毛毛",
        emoji: "🐹",
        age: "1歲",
        size: "小型",
        desc: "愛發出啾啾聲的天竺鼠",
        feed: 20,
        unsafeFoods: ["巧克力", "酪梨", "洋蔥", "蒜頭", "馬鈴薯發芽部分"]
    },
    {
        id: "snake",
        name: "條條",
        emoji: "🐍",
        age: "3歲",
        size: "中型",
        desc: "安靜觀察世界的蛇",
        feed: 15,
        unsafeFoods: ["麵包", "牛奶", "巧克力", "調味肉類", "不適合的活體獵物"]
    },
    {
        id: "frog",
        name: "呱呱",
        emoji: "🐸",
        age: "1歲",
        size: "小型",
        desc: "喜歡在池邊跳來跳去",
        feed: 10,
        unsafeFoods: ["巧克力", "麵包", "乳製品", "螢火蟲", "農藥昆蟲"]
    },
    {
        id: "hedgehog",
        name: "刺刺",
        emoji: "🦔",
        age: "2歲",
        size: "小型",
        desc: "害羞但很可愛的小刺蝟",
        feed: 15,
        unsafeFoods: ["巧克力", "葡萄", "洋蔥", "蒜頭", "酒精"]
    },
    {
        id: "horse",
        name: "奔奔",
        emoji: "🐴",
        age: "5歲",
        size: "大型",
        desc: "充滿活力的牧場小馬",
        feed: 80,
        unsafeFoods: ["巧克力", "酪梨", "洋蔥", "蒜頭", "發霉牧草"]
    },
    {
        id: "goat",
        name: "咩咩",
        emoji: "🐐",
        age: "3歲",
        size: "中型",
        desc: "愛探索牧場的小山羊",
        feed: 60,
        unsafeFoods: ["酪梨", "巧克力", "洋蔥", "發霉飼料", "有毒植物"]
    },
    {
        id: "pig",
        name: "豬豬",
        emoji: "🐷",
        age: "2歲",
        size: "大型",
        desc: "聰明又愛找零食的小豬",
        feed: 70,
        unsafeFoods: ["巧克力", "酒精", "發霉食物", "生的乾豆類"]
    },
    {
        id: "duck",
        name: "嘎嘎",
        emoji: "🦆",
        age: "1歲",
        size: "中型",
        desc: "喜歡水池與陽光的鴨鴨",
        feed: 30,
        unsafeFoods: ["巧克力", "酪梨", "洋蔥", "發霉食物", "過鹹零食"]
    },
    {
        id: "chicken",
        name: "咕咕",
        emoji: "🐔",
        age: "1歲",
        size: "中型",
        desc: "喜歡探索的小雞",
        feed: 30,
        unsafeFoods: ["巧克力", "咖啡", "發芽馬鈴薯", "生豆類", "酪梨", "洋蔥", "發霉食物", "過鹹食物"]
    },
    {
        id: "owl",
        name: "晚晚",
        emoji: "🦉",
        age: "4歲",
        size: "中型",
        desc: "夜晚很精神的貓頭鷹",
        feed: 25,
        unsafeFoods: ["巧克力", "麵包", "加工食品", "調味肉類"]
    },
    {
        id: "rhinoceros-beetle",
        name: "角角",
        emoji: "🪲",
        age: "2歲",
        size: "小型",
        desc: "力氣很大的甲蟲小夥伴",
        feed: 20,
        unsafeFoods: ["巧克力", "鹹食", "加糖飲料", "腐敗水果"]
    },
    {
        id: "cow",
        name: "牛牛",
        emoji: "🐮",
        age: "2歲",
        size: "大型",
        desc: "愛吃青草的牧場小牛",
        feed: 80,
        unsafeFoods: ["巧克力", "洋蔥", "蒜頭", "發霉飼料", "腐敗食物"]
    }
];

// 初始化資料
let selected = pets[0];

let records = [];

try {
    const savedRecords = JSON.parse(
        localStorage.getItem("petFeedRecords") || "[]"
    );

    if (Array.isArray(savedRecords)) {
        records = savedRecords;
    }
} catch (error) {
    localStorage.removeItem("petFeedRecords");
}

let trendChart;
let pieChart;

let petState = {};
let datePetState = {};
let actionHistory = [];
let redoHistory = [];
let careRecords = {};
let fatalFeedInProgress = false;

try {
    petState = JSON.parse(localStorage.getItem("petTamagoState") || "{}");

    if (!petState || typeof petState !== "object" || Array.isArray(petState)) {
        petState = {};
    }
} catch (error) {
    petState = {};
}

try {
    datePetState = JSON.parse(localStorage.getItem("petTamagoDateState") || "{}");

    if (!datePetState || typeof datePetState !== "object" || Array.isArray(datePetState)) {
        datePetState = {};
    }
} catch (error) {
    datePetState = {};
}

try {
    careRecords = JSON.parse(localStorage.getItem("petCareRecords") || "{}");
    if (!careRecords || typeof careRecords !== "object" || Array.isArray(careRecords)) {
        careRecords = {};
    }
} catch (error) {
    careRecords = {};
}

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}

function randomDifferentInt(min, max, previousValue) {
    const value = randomInt(min, max);
    return value === previousValue
        ? value === max ? min : value + 1
        : value;
}

function createUniqueDailyValues(min, max, field) {
    const usedValues = new Set();
    const values = {};

    pets.forEach(pet => {
        const previousValue = petState[pet.id] && petState[pet.id][field];
        const availableValues = [];

        for (let value = min; value <= max; value += 1) {
            if (value !== previousValue && !usedValues.has(value)) {
                availableValues.push(value);
            }
        }

        const value = availableValues[randomInt(0, availableValues.length - 1)];
        usedValues.add(value);
        values[pet.id] = value;
    });

    return values;
}

function createRandomPetState(previousState, dailyValues) {
    const level = randomDifferentInt(1, 5, previousState && previousState.level);
    const xpMin = (level - 1) * 100;
    const xp = randomDifferentInt(
        xpMin,
        xpMin + 99,
        previousState && previousState.xp
    );

    return {
        fullness: dailyValues.fullness,
        mood: dailyValues.mood,
        health: dailyValues.health,
        xp,
        level,
        lastUpdatedDate: today(),
        dailyRandomizedDate: today()
    };
}

function refreshDailyPetStates() {
    const currentDate = today();
    const allStatesValid = pets.every(pet => {
        const state = petState[pet.id];
        return state &&
            typeof state === "object" &&
            !Array.isArray(state) &&
            state.lastUpdatedDate === currentDate &&
            typeof state.fullness === "number" &&
            typeof state.mood === "number" &&
            typeof state.health === "number" &&
            typeof state.xp === "number" &&
            typeof state.level === "number";
    });
    const allDailyValuesAreUnique = ["fullness", "mood", "health"].every(field => {
        const values = pets.map(pet => petState[pet.id] && petState[pet.id][field]);
        return new Set(values).size === pets.length;
    });
    const allStatesRandomizedToday = pets.every(pet =>
        petState[pet.id] &&
        petState[pet.id].dailyRandomizedDate === currentDate
    );

    if (allStatesValid && allStatesRandomizedToday) {
        return false;
    }

    if (allStatesValid && allDailyValuesAreUnique) {
        pets.forEach(pet => {
            petState[pet.id].dailyRandomizedDate = currentDate;
        });
        savePetState();
        return true;
    }

    const dailyValues = {
        fullness: createUniqueDailyValues(20, 90, "fullness"),
        mood: createUniqueDailyValues(30, 100, "mood"),
        health: createUniqueDailyValues(55, 100, "health")
    };

    pets.forEach(pet => {
        petState[pet.id] = createRandomPetState(petState[pet.id], {
            fullness: dailyValues.fullness[pet.id],
            mood: dailyValues.mood[pet.id],
            health: dailyValues.health[pet.id]
        });
    });

    savePetState();
    return true;
}

function getPetState() {
    refreshDailyPetStates();
    const state = petState[selected.id];
    return state;
}

function savePetState() {
    localStorage.setItem("petTamagoState", JSON.stringify(petState));
}

function saveDatePetState() {
    localStorage.setItem("petTamagoDateState", JSON.stringify(datePetState));
}

function getDatePetState(date) {
    if (!datePetState[date]) {
        datePetState[date] = {};
    }

    if (!datePetState[date][selected.id] || typeof datePetState[date][selected.id] !== "object") {
        datePetState[date][selected.id] = {
            fullness: randomInt(20, 95),
            mood: randomInt(30, 100),
            health: getPetState().health,
            level: getPetState().level
        };
        saveDatePetState();
    }

    if (typeof datePetState[date][selected.id].health !== "number") {
        datePetState[date][selected.id].health = getPetState().health;
        saveDatePetState();
    }

    return datePetState[date][selected.id];
}

function playWithPet(action) {
    pushActionSnapshot();
    const state = getPetState();

    if (action === "pet") {
        state.mood = Math.min(100, state.mood + 12);
        state.xp += 8;
        $("stageMessage").textContent = `${selected.name}被摸摸，尾巴搖得好開心！`;
    } else if (action === "play") {
        state.fullness = Math.max(0, state.fullness - 8);
        state.mood = Math.min(100, state.mood + 18);
        state.xp += 15;
        $("stageMessage").textContent = `${selected.name}追著球跑，玩得很開心！`;
    } else {
        state.fullness = Math.max(0, state.fullness - 12);
        state.mood = Math.min(100, state.mood + 15);
        state.xp += 20;
        $("stageMessage").textContent = `${selected.name}散步回來，精神都變好了！`;
    }

    const nextLevel = Math.floor(state.xp / 100) + 1;

    if (nextLevel > state.level) {
        state.level = nextLevel;
        $("stageMessage").textContent = `${selected.name}升級成 LV.${state.level}！太棒了！`;
    }

    $("feedStage").classList.remove("playing", "playing-ball", "walking", "sleeping");
    void $("feedStage").offsetWidth;
    $("feedStage").classList.add("playing");
    if (action === "play") {
        $("feedStage").classList.add("playing-ball");
    } else if (action === "walk") {
        $("feedStage").classList.add("walking");
    }

    savePetState();
    updatePetStateView();
}

function updatePetStateView() {
    const selectedDate = $("dateFilter").value;
    const state = selectedDate && selectedDate !== today()
        ? getDatePetState(selectedDate)
        : getPetState();

    $("hungerValue").textContent = state.fullness;
    $("hungerMeter").style.width = `${state.fullness}%`;
    $("moodValue").textContent = state.mood;
    $("moodMeter").style.width = `${state.mood}%`;
    $("healthValue").textContent = state.health;
    $("healthMeter").style.width = `${state.health}%`;
    $("petLevel").textContent = state.level;

    $("stagePet").classList.toggle(
        "sad-pet",
        state.fullness < 25 || state.mood < 35 || state.health < 35
    );
}

function getCareKey() {
    return `${today()}_${selected.id}`;
}

function getCareProgress() {
    if (!careRecords[getCareKey()] || typeof careRecords[getCareKey()] !== "object") {
        careRecords[getCareKey()] = {};
    }
    return careRecords[getCareKey()];
}

function updateCareView() {
    const progress = getCareProgress();
    const done = ["brush", "drink", "rest"].filter(action => progress[action]).length;

    $("missionDone").textContent = done;
    $("missionProgress").style.width = `${done / 3 * 100}%`;

    document.querySelectorAll("[data-care]").forEach(button => {
        button.classList.toggle("done", Boolean(progress[button.dataset.care]));
    });
}

let toastTimer;

function showToast(message) {
    const toast = $("feedToast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function addReaction(symbol) {
    const stage = $("feedStage");
    const reaction = document.createElement("span");
    reaction.className = "reaction-pop";
    reaction.textContent = symbol;
    reaction.style.left = `${45 + randomInt(-12, 12)}%`;
    reaction.style.top = `${35 + randomInt(-5, 12)}%`;
    stage.appendChild(reaction);
    setTimeout(() => reaction.remove(), 1200);
}

// 快速取得 HTML 元素
const $ = id => document.getElementById(id);

function cloneData(value) {
    return JSON.parse(JSON.stringify(value));
}

function createActionSnapshot() {
    return {
        selectedId: selected.id,
        records: cloneData(records),
        petState: cloneData(petState),
        careRecords: cloneData(careRecords),
        datePetState: cloneData(datePetState),
        amount: $("amount").value,
        feedTime: $("feedTime").value,
        foodType: $("foodType").value,
        dateFilter: $("dateFilter").value
    };
}

function pushActionSnapshot() {
    actionHistory.push(createActionSnapshot());
    if (actionHistory.length > 30) actionHistory.shift();
    redoHistory = [];
    updateHistoryButtons();
}

function updateHistoryButtons() {
    $("undoBtn").disabled = actionHistory.length === 0;
    $("redoBtn").disabled = redoHistory.length === 0;
}

function restoreActionSnapshot(snapshot) {
    selected = pets.find(pet => pet.id === snapshot.selectedId) || pets[0];
    records = cloneData(snapshot.records);
    petState = cloneData(snapshot.petState);
    careRecords = cloneData(snapshot.careRecords);
    datePetState = cloneData(snapshot.datePetState);

    localStorage.setItem("petFeedRecords", JSON.stringify(records));
    localStorage.setItem("petTamagoState", JSON.stringify(petState));
    localStorage.setItem("petCareRecords", JSON.stringify(careRecords));
    localStorage.setItem("petTamagoDateState", JSON.stringify(datePetState));

    $("amount").value = snapshot.amount;
    $("amountValue").textContent = snapshot.amount;
    $("feedTime").value = snapshot.feedTime;
    $("foodType").value = snapshot.foodType;
    $("dateFilter").value = snapshot.dateFilter;

    $("stagePet").textContent = selected.emoji;
    $("feedStage").classList.remove(
        "fatal", "sleeping", "playing", "playing-ball", "walking", "feeding",
        "resisting", "refusing", "sick"
    );
    $("selectedEmoji").textContent = selected.emoji;
    $("selectedName").textContent = selected.name;
    $("dashName").textContent = selected.name;
    $("stageMessage").textContent = `${selected.name}回到上一步的狀態囉！`;

    presets();
    renderPets();
    updateFoodWarning();
    updateCareView();
    updatePetStateView();
    updateDashboard();
}

// 取得今天日期
function today() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// 預設日期為今天
$("dateFilter").value = today();

// 取得目前毛孩與日期的紀錄
function petRecords() {
    return records.filter(
        r =>
            r.petId === selected.id &&
            r.date === $("dateFilter").value
    );
}

function dateWithOffset(offset) {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function createDailySampleRecords(pet, date) {
    const sampleCount = randomInt(1, 3);

    for (let index = 0; index < sampleCount; index++) {
        const amount = Math.max(
            5,
            Math.round(pet.feed * randomInt(70, 130) / 100)
        );
        const eaten = Math.round(amount * randomInt(60, 95) / 100);
        const hour = String(randomInt(6, 21)).padStart(2, "0");
        const minute = ["00", "15", "30", "45"][randomInt(0, 3)];

        records.push({
            id: `daily-${pet.id}-${date}-${index}`,
            petId: pet.id,
            petName: pet.name,
            date,
            time: `${hour}:${minute}`,
            foodType: "日常飼料",
            amount,
            eaten,
            left: amount - eaten,
            behavior: "eating",
            sample: true
        });
    }
}

function ensureRecentSampleRecords() {
    if (localStorage.getItem("petDataCleared") === "true") {
        return false;
    }

    let changed = false;
    const recentDates = [];

    for (let offset = -6; offset <= 0; offset++) {
        const date = dateWithOffset(offset);
        recentDates.push(date);

        pets.forEach(pet => {
            const hasRecords = records.some(
                record => record.petId === pet.id && record.date === date
            );

            if (!hasRecords) {
                createDailySampleRecords(pet, date);
                changed = true;
            }
        });
    }

    const recordCount = records.length;
    records = records.filter(
        record => !record.sample || recentDates.includes(record.date)
    );
    changed = changed || records.length !== recordCount;

    if (changed) {
        localStorage.setItem("petFeedRecords", JSON.stringify(records));
    }

    return changed;
}

function populateUnsafeFoodOptions() {
    const foods = [...new Set(pets.reduce(
        (allFoods, pet) => allFoods.concat(pet.unsafeFoods),
        []
    ))];
    const options = $("unsafeFoodOptions");

    foods.forEach(food => {
        const option = document.createElement("option");
        option.value = food;
        option.textContent = `⚠ ${food}`;
        options.appendChild(option);
    });
}

function updateFoodWarning() {
    const food = $("foodType").value;
    const warning = $("foodWarning");
    const isListedAsUnsafe = pets.some(pet => pet.unsafeFoods.includes(food));

    warning.classList.remove("safe-other");

    const amount = +$("amount").value;
    const fatalAmount = isListedAsUnsafe && amount >= selected.feed * 1.5;

    if (fatalAmount) {
        warning.classList.add("safe-other");
        warning.textContent = `⚠ 禁忌食物達建議份量的 1.5 倍時會觸發死亡模擬。`;
        return;
    }

    if (!isListedAsUnsafe) {
        warning.textContent = "";
        return;
    }

    if (selected.unsafeFoods.includes(food)) {
        warning.textContent = `⚠ ${food}是${selected.name}的禁忌食物；餵食後健康會下降，達建議份量的 1.5 倍才會觸發死亡模擬。`;
    } else {
        warning.classList.add("safe-other");
        warning.textContent = `⚠ ${food}列在其他毛孩的禁忌清單中；餵食後健康也會下降，且不代表它適合${selected.name}食用。`;
    }
}

// 顯示毛孩卡片
function renderPets() {

    $("petGrid").innerHTML = pets.map(p => `
        <article class="pet-card ${p.id === selected.id ? "active" : ""}"
            aria-label="${p.name}毛孩卡片">
            <button class="pet-select"
                type="button"
            data-pet="${p.id}">

            <span class="check">
                ${p.id === selected.id ? "✓" : ""}
            </span>

            <div class="pet-emoji">
                <span class="pet-emoji-sparkle" aria-hidden="true">✦</span>
                <span class="pet-emoji-art" aria-hidden="true">${p.emoji}</span>
                <span class="pet-emoji-flower" aria-hidden="true">✿</span>
            </div>

            <h3>${p.name}</h3>

            <p>${p.desc}</p>

            <div class="pet-meta">
                <span>${p.age}</span>
                <span>${p.size}</span>
                <span>專屬紀錄</span>
            </div>

            </button>
            <button class="pet-card-info" type="button" data-food-guide="${p.id}">
                ✿ 飲食小百科
            </button>
        </article>
    `).join("");

    // 點擊毛孩卡片
    document.querySelectorAll("[data-pet]").forEach(b => {
        b.onclick = () => {
            if (b.dataset.pet !== selected.id) {
                pushActionSnapshot();
                selectPet(b.dataset.pet);
                showToast(`已切換到${selected.name}`);
            }
        };
    });

    document.querySelectorAll("[data-food-guide]").forEach(button => {
        button.onclick = () => openFoodGuide(button.dataset.foodGuide);
    });
}

function openFoodGuide(id, ingestedFood) {
    const pet = pets.find(item => item.id === id);
    if (!pet) {
        console.error(`找不到毛孩飲食資料：${id}`);
        return;
    }

    $("foodGuideEmoji").textContent = pet.emoji;
    $("foodGuideTitle").textContent = ingestedFood
        ? `${ingestedFood}誤食提醒`
        : `${pet.name}的飲食守則`;
    $("foodGuideIntro").textContent = ingestedFood
        ? `「${ingestedFood}」列在${pet.name}的禁忌清單中。風險會因物種、攝取量與個體狀況而異；以下是${pet.name}應避免的食物：`
        : "以下食物請避免餵食，或特別留意接觸風險：";

    const foodList = $("foodGuideList");
    foodList.replaceChildren(...pet.unsafeFoods.map(food => {
        const item = document.createElement("li");
        item.textContent = food;
        return item;
    }));

    $("foodGuideDialog").showModal();
}

// 切換毛孩
function selectPet(id) {

    selected = pets.find(p => p.id === id);
    $("feedStage").classList.remove(
        "fatal", "sleeping", "playing", "playing-ball", "walking", "feeding",
        "resisting", "refusing", "sick"
    );

    $("stagePet").textContent = selected.emoji;
    $("selectedEmoji").textContent = selected.emoji;
    $("selectedName").textContent = selected.name;
    $("dashName").textContent = selected.name;

    $("amount").value = selected.feed;
    $("amountValue").textContent = selected.feed;

    presets();

    renderPets();

    updatePetStateView();
    updateCareView();
    updateFoodWarning();
    updateDashboard();
}

// 更新份量按鈕狀態
function presets() {

    document.querySelectorAll("[data-amount]").forEach(b => {

        b.classList.toggle(
            "chosen",
            +b.dataset.amount === +$("amount").value
        );

    });
}

// 滑動調整餵食份量
$("amount").oninput = () => {

    $("amountValue").textContent = $("amount").value;

    presets();
    updateFoodWarning();
};

// 點選固定份量按鈕
document.querySelectorAll("[data-amount]").forEach(b => {

    b.onclick = () => {

        $("amount").value = b.dataset.amount;

        $("amountValue").textContent = b.dataset.amount;

        presets();
        updateFoodWarning();
    };

});

// 日期改變時更新數據
$("dateFilter").onchange = () => {
    updateDashboard();
    updatePetStateView();
};

$("foodType").onchange = updateFoodWarning;

function requestFeeding() {
    if (fatalFeedInProgress) return;

    const foodType = $("foodType").value;
    const isAnyUnsafeFood = pets.some(pet => pet.unsafeFoods.includes(foodType));
    const fatalAmount = isAnyUnsafeFood && +$("amount").value >= selected.feed * 1.5;

    if (isAnyUnsafeFood || fatalAmount) {
        $("unsafeConfirmEmoji").textContent = selected.emoji;
        $("unsafeConfirmTitle").textContent = fatalAmount
            ? "過量餵食風險"
            : "禁忌食物風險";
        $("unsafeConfirmMessage").textContent = fatalAmount
            ? `你選擇了「${foodType}」，這是禁忌食物欄中的食物，而且份量已達建議份量的 1.5 倍。繼續餵食會觸發虛構的死亡動畫；這不是醫療判定。`
            : `你選擇了「${foodType}」，這是至少一隻毛孩的禁忌食物，餵給${selected.name}後健康與心情會下降。仍要繼續模擬餵食嗎？`;
        $("unsafeFoodConfirmDialog").showModal();
        return;
    }

    feedPet();
}

$("feedBtn").onclick = requestFeeding;
$("confirmUnsafeFeed").onclick = () => {
    $("unsafeFoodConfirmDialog").close();
    feedPet();
};
$("cancelUnsafeFeed").onclick = () => $("unsafeFoodConfirmDialog").close();
$("closeUnsafeConfirm").onclick = () => $("unsafeFoodConfirmDialog").close();
$("unsafeFoodConfirmDialog").onclick = event => {
    if (event.target === $("unsafeFoodConfirmDialog")) {
        $("unsafeFoodConfirmDialog").close();
    }
};

// 開始模擬餵食
function feedPet() {
    if (fatalFeedInProgress) return;

    pushActionSnapshot();
    localStorage.removeItem("petDataCleared");

    const amount = +$("amount").value;
    const time = $("feedTime").value;
    const foodType = $("foodType").value;
    const state = getPetState();

    const recommendedAmount = selected.feed;
    const fedPetId = selected.id;
    const unsafeFood = pets.some(pet => pet.unsafeFoods.includes(foodType));
    const fatalUnsafeFood = unsafeFood && amount >= recommendedAmount * 1.5;
    const tooFull = state.fullness >= 85;
    const muchTooMuch = amount >= recommendedAmount * 1.5;
    const somewhatTooMuch = amount >= recommendedAmount * 1.25;
    let eatingBehavior = "eating";
    let eaten = Math.round(amount * (0.72 + Math.random() * 0.23));

    if (fatalUnsafeFood) {
        eatingBehavior = "unsafe";
        state.health = 0;
        state.mood = Math.max(0, state.mood - randomInt(18, 30));
        state.fullness = Math.min(100, state.fullness + Math.round(eaten / 2));
        $("stageMessage").textContent =
            `${selected.name}被餵到達建議份量的 1.5 倍！健康度歸零，模擬情境中倒下了。`;
    } else if (unsafeFood) {
        eatingBehavior = "unsafe";
        state.health = Math.max(0, state.health - randomInt(25, 40));
        state.mood = Math.max(0, state.mood - randomInt(18, 30));
        state.fullness = Math.min(100, state.fullness + Math.round(eaten / 2));
        $("stageMessage").textContent =
            `${selected.name}誤食了${foodType}，身體不舒服，健康與心情下降了！`;
    } else if (tooFull) {
        eatingBehavior = "refusing";
        eaten = randomInt(0, Math.round(amount * 0.05));
        state.mood = Math.max(0, state.mood - randomInt(8, 16));
        $("stageMessage").textContent =
            `${selected.name}已經吃飽了，轉開頭拒絕再吃！`;
    } else if (muchTooMuch) {
        eatingBehavior = "sleeping";
        eaten = Math.round(amount * randomInt(70, 85) / 100);
        state.mood = Math.max(0, state.mood - randomInt(5, 12));
        $("stageMessage").textContent =
            `${selected.name}吃太多了，吃飽後睡著了！`;
    } else if (somewhatTooMuch) {
        eatingBehavior = "resisting";
        eaten = Math.round(amount * randomInt(35, 55) / 100);
        state.mood = Math.max(0, state.mood - randomInt(3, 8));
        $("stageMessage").textContent =
            `${selected.name}覺得份量有點多，猶豫了一下！`;
    } else {
        state.fullness = Math.min(100, state.fullness + Math.round(eaten / 2));
        state.mood = Math.min(100, state.mood + Math.round(eaten / 5));
        state.xp += eaten;
    }

    if (eatingBehavior !== "eating" && eatingBehavior !== "unsafe") {
        state.fullness = Math.min(100, state.fullness + Math.round(eaten / 2));
    }

    const left = amount - eaten;

    const nextLevel = Math.floor(state.xp / 100) + 1;

    if (nextLevel > state.level) {
        state.level = nextLevel;
        if (!fatalUnsafeFood && !unsafeFood && eatingBehavior !== "sleeping") {
            $("stageMessage").textContent = `${selected.name}升級成 LV.${state.level}！太棒了！`;
        }
    } else if (eatingBehavior === "eating") {
        $("stageMessage").textContent =
            `${selected.name}正在享用${foodType}！好幸福！`;
    }

    savePetState();
    updatePetStateView();

    // 建立餵食紀錄
    records.push({
        id: Date.now(),
        petId: selected.id,
        petName: selected.name,
        date: today(),
        time,
        foodType,
        amount,
        eaten,
        left,
        behavior: eatingBehavior
    });

    // 儲存到瀏覽器
    localStorage.setItem(
        "petFeedRecords",
        JSON.stringify(records)
    );

    // 重新觸發動畫
    $("feedStage").classList.remove(
        "feeding", "resisting", "refusing", "sick", "fatal", "sleeping",
        "playing", "playing-ball", "walking"
    );

    void $("feedStage").offsetWidth;

    if (fatalUnsafeFood) {
        fatalFeedInProgress = true;
        $("feedBtn").disabled = true;
        $("feedBtn").textContent = "⚠ 模擬情境結束";
        $("feedStage").classList.add("fatal");
        setTimeout(() => openFoodGuide(fedPetId, foodType), 1400);
    } else if (eatingBehavior === "unsafe") {
        $("feedStage").classList.add("feeding");
        $("feedStage").classList.add("sick");
    } else if (eatingBehavior === "sleeping") {
        $("feedStage").classList.add("sleeping");
    } else if (eatingBehavior !== "eating") {
        $("feedStage").classList.add("feeding");
        $("feedStage").classList.add(eatingBehavior);
    } else {
        $("feedStage").classList.add("feeding");
    }

    // 更新飼料顯示
    $("kibble").textContent = "● ● ● ● ●";

    // 按鈕顯示完成狀態
    $("feedBtn").textContent = "✓ 餵食完成！";

    setTimeout(() => {

        if (!fatalUnsafeFood) {
            $("feedBtn").textContent = "🥣 開始餵食";
        }

        if (fatalUnsafeFood) return;
        if (unsafeFood) {
            $("stageMessage").textContent =
                `${selected.name}吃了不適合的${foodType}，請改餵適合的食物。`;
        } else if (eatingBehavior === "sleeping") {
            $("stageMessage").textContent =
                `${selected.name}吃飽後舒服地睡著了！`;
        } else if (state.fullness >= 85) {
            $("stageMessage").textContent =
                `${selected.name}已經飽飽了，不想再吃更多！`;
        } else if (eatingBehavior === "refusing") {
            $("stageMessage").textContent =
                `${selected.name}拒絕這份份量，剩餘飼料會保留在碗裡。`;
        } else if (eatingBehavior === "resisting") {
            $("stageMessage").textContent =
                `${selected.name}猶豫著離開碗，稍後也許會再試試看。`;
        } else {
            $("stageMessage").textContent =
                `${selected.name}還想再吃一點。`;
        }

    }, 1800);

    // 更新數據儀表板
    updateDashboard();

}

// 更新飲食數據
function updateDashboard() {

    const data = petRecords();

    // 計算餵食總量
    const fed = data.reduce(
        (s, r) => s + r.amount,
        0
    );

    // 計算實際進食量
    const eaten = data.reduce(
        (s, r) => s + r.eaten,
        0
    );

    // 計算剩餘飼料量
    const left = data.reduce(
        (s, r) => s + r.left,
        0
    );

    // 更新數字
    $("totalFed").textContent = fed;
    $("totalEaten").textContent = eaten;
    $("totalLeft").textContent = left;
    $("feedCount").textContent = data.length;

    // 更新歷史紀錄
    $("historyList").innerHTML = data.length

        ? data.slice().reverse().map(r => `
            <div class="history-row">
                <span>${r.time}</span>
                <span>
                    ${r.foodType || "未記錄"}
                    ${r.sample ? '<small class="sample-tag">每日隨機</small>' : ""}
                </span>
                <span>餵食 ${r.amount}g</span>
                <span>進食 ${r.eaten}g</span>
                <span>剩餘 ${r.left}g</span>
                <span class="behavior-${r.behavior || "eating"}">
                    ${r.behavior === "refusing"
                        ? "拒絕進食"
                        : r.behavior === "resisting"
                            ? "有些抗拒"
                            : r.behavior === "unsafe"
                                ? "誤食禁忌食物"
                                : r.behavior === "sleeping"
                                    ? "吃太多睡著"
                                : "正常進食"}
                </span>
            </div>
        `).join("")

        : `
            <div class="empty">
                目前尚無紀錄，開始模擬餵食來建立毛孩的飲食數據吧！
            </div>
        `;

    // 更新圖表
    charts(data);
}

// 建立飲食圖表
function charts(data) {

    if (typeof Chart === "undefined") {
        return;
    }

    const labels = [];
    const vals = [];

    // 取得最近七天資料
    for (let i = 6; i >= 0; i--) {

        let d = new Date();

        d.setDate(d.getDate() - i);

        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const key = `${year}-${month}-${day}`;

        labels.push(
            `${d.getMonth() + 1}/${d.getDate()}`
        );

        // 計算該日期實際進食量
        vals.push(
            records
                .filter(
                    r =>
                        r.petId === selected.id &&
                        r.date === key
                )
                .reduce(
                    (s, r) => s + r.eaten,
                    0
                )
        );

    }

    // 若原本有趨勢圖，先刪除
    if (trendChart) {
        trendChart.destroy();
    }

    // 建立七日進食趨勢圖
    trendChart = new Chart(
        $("trendChart"),
        {
            type: "bar",

            data: {
                labels,

                datasets: [
                    {
                        label: "實際進食量(g)",
                        data: vals,
                        backgroundColor: "#B8D8C0",
                        borderRadius: 7,
                        borderSkipped: false
                    }
                ]
            },

            options: {
                responsive: true,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,

                        grid: {
                            color: "#e5e5da"
                        }
                    },

                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        }
    );

    // 若原本有圓餅圖，先刪除
    if (pieChart) {
        pieChart.destroy();
    }

    // 建立今日飲食比例圖
    pieChart = new Chart(
        $("pieChart"),
        {
            type: "doughnut",

            data: {
                labels: [
                    "實際進食",
                    "剩餘飼料"
                ],

                datasets: [
                    {
                        data: [
                            data.reduce(
                                (s, r) => s + r.eaten,
                                0
                            ),

                            data.reduce(
                                (s, r) => s + r.left,
                                0
                            )
                        ],

                        backgroundColor: [
                            "#244B43",
                            "#F4A261"
                        ],

                        borderWidth: 0,
                        hoverOffset: 5
                    }
                ]
            },

            options: {
                cutout: "68%",

                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        }
    );

}

// 手機版選單
$("menu").onclick = () => {

    document
        .querySelector("nav")
        .classList.toggle("open");

};

// 點擊導覽連結後關閉選單
document.querySelectorAll("nav a").forEach(a => {

    a.onclick = () => {

        document
            .querySelector("nav")
            .classList.remove("open");

    };

});

const foodGuideDialog = $("foodGuideDialog");
$("closeFoodGuide").onclick = () => foodGuideDialog.close();
$("dismissFoodGuide").onclick = () => foodGuideDialog.close();
foodGuideDialog.addEventListener("close", () => {
    $("feedStage").classList.remove("fatal");
    if (fatalFeedInProgress) {
        fatalFeedInProgress = false;
        $("feedBtn").disabled = false;
        $("feedBtn").textContent = "🥣 開始餵食";
    }
});
foodGuideDialog.onclick = event => {
    if (event.target === foodGuideDialog) {
        foodGuideDialog.close();
    }
};

// 陪毛孩互動
document.querySelectorAll("[data-action]").forEach(button => {
    button.onclick = () => playWithPet(button.dataset.action);
});

document.querySelectorAll("[data-care]").forEach(button => {
    button.onclick = () => {
        const action = button.dataset.care;
        const progress = getCareProgress();

        if (progress[action]) {
            showToast(`${selected.name}今天已完成這個照護任務囉！`);
            addReaction("♡");
            return;
        }

        pushActionSnapshot();
        const state = getPetState();
        progress[action] = true;
        state.mood = Math.min(100, state.mood + (action === "rest" ? 18 : 12));
        if (action === "drink") {
            state.health = Math.min(100, state.health + 8);
        } else if (action === "rest") {
            state.health = Math.min(100, state.health + 10);
        }
        state.xp += action === "rest" ? 18 : 12;
        localStorage.setItem("petCareRecords", JSON.stringify(careRecords));
        savePetState();

        const messages = {
            brush: `${selected.name}的毛髮越來越亮了！`,
            drink: `${selected.name}喝了清水，精神又來了！`,
            rest: `${selected.name}舒服地休息了一會兒！`
        };
        const symbols = {
            brush: "✨",
            drink: "💧",
            rest: "🌙"
        };

        showToast(messages[action]);
        addReaction(symbols[action]);
        updateCareView();
        updatePetStateView();
    };
});

$("stagePet").onclick = () => {
    playWithPet("pet");
    addReaction(randomInt(0, 1) ? "♥" : "✨");
};

$("undoBtn").onclick = () => {
    if (actionHistory.length === 0) return;

    const current = createActionSnapshot();
    const previous = actionHistory.pop();
    redoHistory.push(current);
    restoreActionSnapshot(previous);
    updateHistoryButtons();
    showToast("已回到上一步");
};

$("redoBtn").onclick = () => {
    if (redoHistory.length === 0) return;

    const current = createActionSnapshot();
    const next = redoHistory.pop();
    actionHistory.push(current);
    restoreActionSnapshot(next);
    updateHistoryButtons();
    showToast("已前進下一步");
};

function clearAllPetData() {
    records = [];
    petState = {};
    datePetState = {};
    careRecords = {};
    actionHistory = [];
    redoHistory = [];

    localStorage.removeItem("petFeedRecords");
    localStorage.removeItem("petTamagoState");
    localStorage.removeItem("petTamagoDateState");
    localStorage.removeItem("petCareRecords");
    localStorage.setItem("petDataCleared", "true");

    $("dateFilter").value = today();
    $("amount").value = selected.feed;
    $("amountValue").textContent = selected.feed;
    $("foodType").value = "乾飼料";
    $("stageMessage").textContent = `${selected.name}的數據已清除，可以重新開始照護！`;
    $("feedStage").classList.remove(
        "feeding", "resisting", "refusing", "sick", "sleeping", "playing",
        "playing-ball", "walking"
    );

    refreshDailyPetStates();
    presets();
    updateCareView();
    updateFoodWarning();
    updatePetStateView();
    updateDashboard();
    updateHistoryButtons();
    showToast("所有數據已清除");
}

const clearDataDialog = $("clearDataDialog");
$("clearDataBtn").onclick = () => clearDataDialog.showModal();
$("closeClearData").onclick = () => clearDataDialog.close();
$("cancelClearData").onclick = () => clearDataDialog.close();
$("confirmClearData").onclick = () => {
    clearDataDialog.close();
    clearAllPetData();
};
clearDataDialog.onclick = event => {
    if (event.target === clearDataDialog) {
        clearDataDialog.close();
    }
};

// 網頁初始化
populateUnsafeFoodOptions();
ensureRecentSampleRecords();
refreshDailyPetStates();

renderPets();

selectPet("cat");
updateCareView();
updateFoodWarning();
updateHistoryButtons();

setInterval(() => {
    const statesChanged = refreshDailyPetStates();
    const samplesChanged = ensureRecentSampleRecords();

    if (statesChanged) {
        updatePetStateView();
    }
    if (statesChanged || samplesChanged) {
        updateDashboard();
    }
}, 60 * 1000);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        const statesChanged = refreshDailyPetStates();
        const samplesChanged = ensureRecentSampleRecords();

        if (statesChanged) {
            updatePetStateView();
        }
        if (statesChanged || samplesChanged) {
            updateDashboard();
        }
    }
});