console.log("main.js を読み込みました");

function greet() {
    const nameEl = document.getElementById("guest-name");
    const replyEl = document.getElementById("reply");
    if (!nameEl || !replyEl) return;
    replyEl.textContent = nameEl.value + "さん、こんにちは！ 好きなものの欄も見ていってください。";
}

const hobbyWords = ["趣味", "好きなこと", "休みの日", "休日", "料理"];
const foodWords = ["食べ物", "ごはん", "好きな料理", "好物"];
const universityWords = ["大学", "学校", "勉強", "平日"];
const jobWords = ["バイト", "アルバイト", "仕事", "金曜"];
const carWords = ["車", "バイク", "F1", "モータースポーツ", "レース"];
const hometownWords = ["出身", "どこから"];

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "苦手な食べ物はアスパラガスです。" },
    { words: hobbyWords, reply: "趣味はカメラで写真撮影やF1観戦、料理などです。" },
    { words: foodWords, reply: "好きな食べ物は焼肉、蟹です" },
    { words: universityWords, reply: "月曜から金曜の平日は大学に通っています。" },
    { words: jobWords, reply: "金曜日の大学帰りや、土日祝日にアルバイトをしています。" },
    { words: carWords, reply: "車やバイク、F1などのモータースポーツが大好きで、よく公式グッズサイトも見ています。" },
    { words: hometownWords, reply: "愛知県です。" },
    { words: ["誕生日"], reply: "4月23日です。" },
    { words: ["好き"], reply: "好きな食べ物は焼肉、蟹です" }
];

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

function addMessage(text, who) {
    const log = document.getElementById("log");
    if (!log) return;
    const bubble = document.createElement("p");
    bubble.textContent = text;
    bubble.className = "bubble " + who;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
}

// 各地方の代表都市の緯度・経度（Open-Meteo API 取得用）
const cityCoords = {
    "札幌": { latitude: 43.06, longitude: 141.35 },
    "仙台": { latitude: 38.27, longitude: 140.87 },
    "東京": { latitude: 35.68, longitude: 139.69 },
    "名古屋": { latitude: 35.18, longitude: 136.91 },
    "大阪": { latitude: 34.69, longitude: 135.50 },
    "広島": { latitude: 34.39, longitude: 132.46 },
    "福岡": { latitude: 33.59, longitude: 130.40 },
    "那覇": { latitude: 26.21, longitude: 127.68 }
};

function weatherCodeToText(code) {
    if (code === 0) return "快晴";
    if (code === 1) return "晴れ";
    if (code === 2) return "晴れ時々曇り";
    if (code === 3) return "曇り";
    if (code === 45 || code === 48) return "霧";
    if (code >= 51 && code <= 55) return "霧雨";
    if (code === 56 || code === 57) return "着氷性の霧雨";
    if (code === 61) return "小雨";
    if (code === 63) return "雨";
    if (code === 65) return "大雨";
    if (code === 66 || code === 67) return "みぞれ・冷たい雨";
    if (code === 71) return "小雪";
    if (code === 73) return "雪";
    if (code === 75) return "大雪";
    if (code === 77) return "霧雪";
    if (code >= 80 && code <= 82) return "にわか雨";
    if (code === 85 || code === 86) return "にわか雪";
    if (code === 95) return "雷雨";
    if (code === 96 || code === 99) return "ひょうを伴う雷雨";
    return "不明な天気";
}

function getSimpleGroup(code) {
    if (code === 0 || code === 1) return "晴れ";
    if (code === 2 || code === 3 || code === 45 || code === 48) return "曇り";
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "雨";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "雪";
    return "";
}

function degreeToDirection(deg) {
    if (typeof deg !== "number" || Number.isNaN(deg)) return "不明";
    const dirs = [
        "北", "北北東", "北東", "東北東",
        "東", "東南東", "南東", "南南東",
        "南", "南南西", "南西", "西南西",
        "西", "西北西", "北西", "北北西"
    ];
    const index = Math.round(deg / 22.5) % 16;
    return dirs[index];
}

async function fetchCityWeather(city) {
    const coords = cityCoords[city] || cityCoords["名古屋"];
    const url =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=" + coords.latitude +
        "&longitude=" + coords.longitude +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_direction_10m_dominant,wind_speed_10m_max" +
        "&hourly=weather_code" +
        "&wind_speed_unit=ms" +
        "&timezone=Asia%2FTokyo&forecast_days=4";

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error("天気APIの取得に失敗しました");
    }
    return await res.json();
}

function weatherReply(city, data, question = "") {
    let dayIndex = 1;
    let dayLabel = "明日";

    if (question.includes("今日")) {
        dayIndex = 0;
        dayLabel = "今日";
    } else if (question.includes("明後日") || question.includes("あさって")) {
        dayIndex = 2;
        dayLabel = "明後日";
    } else if (question.includes("明々後日") || question.includes("しあさって")) {
        dayIndex = 3;
        dayLabel = "しあさって";
    } else if (question.includes("明日") || question.includes("あした")) {
        dayIndex = 1;
        dayLabel = "明日";
    }

    const dailyCode = data.daily.weather_code[dayIndex];
    let weatherText = weatherCodeToText(dailyCode);

    if (data.hourly && Array.isArray(data.hourly.weather_code)) {
        const morningCode = data.hourly.weather_code[dayIndex * 24 + 9];
        const afternoonCode = data.hourly.weather_code[dayIndex * 24 + 15];
        const morningGroup = getSimpleGroup(morningCode);
        const afternoonGroup = getSimpleGroup(afternoonCode);

        if (morningGroup && afternoonGroup && morningGroup !== afternoonGroup) {
            weatherText = `${morningGroup}のち${afternoonGroup}`;
        }
    }

    const max = Number(data.daily.temperature_2m_max[dayIndex]).toFixed(1);
    const min = Number(data.daily.temperature_2m_min[dayIndex]).toFixed(1);
    const windDeg = data.daily.wind_direction_10m_dominant[dayIndex];
    const windDir = degreeToDirection(windDeg);
    const windSpeed = Number(data.daily.wind_speed_10m_max[dayIndex]).toFixed(1);
    const labelCity = city || "名古屋";

    const firstSentence = `${labelCity}の${dayLabel}の天気は${weatherText}、最高気温は${max}度、最低気温は${min}度です。`;
    const secondSentence = `風向きは${windDir}で、最大風速は${windSpeed}m/sです。`;
    return [firstSentence, secondSentence];
}

async function answer() {
    const questionInput = document.getElementById("question");
    if (!questionInput) return;
    const question = questionInput.value;
    addMessage(question, "user");

    if (question.includes("天気")) {
        const cityEl = document.getElementById("city");
        const city = cityEl ? cityEl.value : "";
        addMessage("天気データを取得中...", "bot");
        try {
            const liveWeather = await fetchCityWeather(city);
            const log = document.getElementById("log");
            if (log && log.lastElementChild) {
                log.removeChild(log.lastElementChild);
            }
            const replies = weatherReply(city, liveWeather, question);
            addMessage(replies[0], "bot");
            addMessage(replies[1], "bot");
        } catch (err) {
            console.error(err);
            const log = document.getElementById("log");
            if (log && log.lastElementChild) {
                log.removeChild(log.lastElementChild);
            }
            addMessage("天気データの取得に失敗しました。時間をおいて再度お試しください。", "bot unknown");
        }
        return;
    }

    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
    questionInput.value = "";
}

let count = 0;

function showLength() {
    const questionInput = document.getElementById("question");
    const countEl = document.getElementById("char-count");
    if (!questionInput || !countEl) return;
    countEl.textContent = questionInput.value.length + "文字";
}

function clearLog() {
    const log = document.getElementById("log");
    const sentCountEl = document.getElementById("sent-count");
    if (log) log.textContent = "";
    count = 0;
    if (sentCountEl) {
        sentCountEl.textContent = "送った回数：" + count + "回";
    }
}

function checkInput(question, city) {
    if (question === "") {
        return "質問を入れてから送ってください。";
    }
    if (question.includes("天気") && city === "") {
        return "天気を聞くときは、町を選んでから送ってください。";
    }
    if (question.trim() === "") {
        return "空白だけでなく、質問を入れてから送ってください。";
    }
    return "";
}

function clearError() {
    const errorEl = document.getElementById("input-error");
    const questionInput = document.getElementById("question");
    if (errorEl) errorEl.textContent = "";
    if (questionInput) questionInput.classList.remove("error");
}

async function send(event) {
    event.preventDefault();
    const questionInput = document.getElementById("question");
    const cityEl = document.getElementById("city");
    if (!questionInput) return;

    const question = questionInput.value;
    const city = cityEl ? cityEl.value : "";
    const error = checkInput(question, city);

    if (error !== "") {
        const errorEl = document.getElementById("input-error");
        if (errorEl) errorEl.textContent = error;
        questionInput.classList.add("error");
        return;
    }

    clearError();
    await answer();
    questionInput.value = "";
    showLength();
    count = count + 1;
    const sentCountEl = document.getElementById("sent-count");
    if (sentCountEl) {
        sentCountEl.textContent = "送った回数：" + count + "回";
    }
}

function showWelcomeMessage() {
    const log = document.getElementById("log");
    if (!log || log.children.length > 0) return;
    addMessage("こんにちは！趣味や好きな食べ物、今日の天気など、気になることを気軽に聞いてみてください。", "bot");
}

const favorites = [
    { name: "一眼レフカメラ", comment: "シャッター音とファインダー越しに狙う感覚が最高です。" },
    { name: "超望遠ズームレンズ", comment: "遠くの被写体も迫力満点に切り取れます。" },
    { name: "広角ズームレンズ", comment: "風景やマシン全体をダイナミックに撮るときに欠かせません。" },
    { name: "F1・モータースポーツ", comment: "マシンの音やスピード感、レースの駆け引きが好きです。" },
    { name: "スポーツカー・MT車", comment: "車好きとして車種や走りの違いを見るのも楽しいです。" }
];

function showFavorites() {
    const filterInput = document.getElementById("filter-word");
    const recommend = document.getElementById("recommend");
    if (!filterInput || !recommend) return;

    const keyword = filterInput.value;
    recommend.textContent = "";

    for (const item of favorites) {
        if (
            keyword === "" ||
            item.name.includes(keyword) ||
            item.comment.includes(keyword)
        ) {
            const card = document.createElement("div");
            card.classList.add("card");

            const title = document.createElement("h3");
            title.textContent = item.name;

            const comment = document.createElement("p");
            comment.textContent = item.comment;

            card.appendChild(title);
            card.appendChild(comment);
            recommend.appendChild(card);
        }
    }
}

const toDomesticName = {
    "Venza": "ハリアー",
    "4Runner": "ハイラックス サーフ",
    "Supra": "スープラ",
    "86": "86",
    "GR86": "GR86",
    "GR Corolla": "GRカローラ",
    "MR2": "MR2",
    "Celica": "セリカ",
    "Corolla": "カローラ",
    "Corolla Cross": "カローラ クロス",
    "Prius": "プリウス",
    "Prius C": "アクア",
    "Prius V": "プリウスα",
    "Prius Prime (PHEV)": "プリウス PHV",
    "Yaris": "ヤリス",
    "Land Cruiser": "ランドクルーザー",
    "RAV4": "RAV4",
    "RAV4 Prime (PHEV)": "RAV4 PHV",
    "C-HR": "C-HR",
    "Crown": "クラウン",
    "Crown Signia": "クラウン エステート",
    "Mirai": "ミライ",
    "bZ4X": "bZ4X",
    "Camry": "カムリ",
    "FJ Cruiser": "FJクルーザー",
    "Highlander": "クルーガー",
    "Previa": "エスティマ",
    "Echo": "ヴィッツ",
    "Paseo": "サイノス",
    "Starlet": "スターレット",
    "Tercel": "ターセル",
    "Corona": "コロナ",
    "Cressida": "マークII",
    "Scion xB": "bB",
    "Scion xA": "ist（イスト）",
    "Scion iQ": "iQ",
    "Scion iM": "オーリス"
};

const extraDomesticModels = [
    { name: "ハイラックス", category: "ピックアップトラック" },
    { name: "GRヤリス", category: "スポーツ / ハッチバック" },
    { name: "ヤリスクロス", category: "コンパクトSUV" },
    { name: "ライズ", category: "コンパクトSUV" },
    { name: "ランドクルーザー 250 / 70", category: "クロスカントリーSUV" },
    { name: "アルファード", category: "ミニバン" },
    { name: "ヴェルファイア", category: "ミニバン" },
    { name: "ノア", category: "ミニバン" },
    { name: "ヴォクシー", category: "ミニバン" },
    { name: "シエンタ", category: "コンパクトミニバン" },
    { name: "ハイエース", category: "バン / ワゴン" },
    { name: "ルーミー", category: "トールワゴン" },
    { name: "センチュリー", category: "ショーファーカー / SUV" },
    { name: "アルテッツァ", category: "スポーツセダン（歴代）" },
    { name: "チェイサー / クレスタ", category: "スポーツセダン（歴代）" },
    { name: "ソアラ", category: "クーペ（歴代）" }
];

// F1英語表記 → 日本語変換マップ
const toJapaneseRaceName = {
    "Australian Grand Prix": "オーストラリアGP",
    "Chinese Grand Prix": "中国GP",
    "Japanese Grand Prix": "日本GP",
    "Bahrain Grand Prix": "バーレーンGP",
    "Saudi Arabian Grand Prix": "サウジアラビアGP",
    "Miami Grand Prix": "マイアミGP",
    "Emilia Romagna Grand Prix": "エミリア・ロマーニャGP",
    "Monaco Grand Prix": "モナコGP",
    "Spanish Grand Prix": "スペインGP",
    "Canadian Grand Prix": "カナダGP",
    "Austrian Grand Prix": "オーストリアGP",
    "British Grand Prix": "イギリスGP",
    "Hungarian Grand Prix": "ハンガリーGP",
    "Belgian Grand Prix": "ベルギーGP",
    "Dutch Grand Prix": "オランダGP",
    "Italian Grand Prix": "イタリアGP",
    "Azerbaijan Grand Prix": "アゼルバイジャンGP",
    "Singapore Grand Prix": "シンガポールGP",
    "United States Grand Prix": "アメリカGP",
    "Mexico City Grand Prix": "メキシコシティGP",
    "Mexican Grand Prix": "メキシコGP",
    "São Paulo Grand Prix": "サンパウロGP",
    "Brazilian Grand Prix": "ブラジルGP",
    "Las Vegas Grand Prix": "ラスベガスGP",
    "Qatar Grand Prix": "カタールGP",
    "Abu Dhabi Grand Prix": "アブダビGP",
    "French Grand Prix": "フランスGP",
    "German Grand Prix": "ドイツGP",
    "Portuguese Grand Prix": "ポルトガルGP",
    "Turkish Grand Prix": "トルコGP",
    "Russian Grand Prix": "ロシアGP",
    "Styrian Grand Prix": "シュタイアーマルクGP",
    "Tuscan Grand Prix": "トスカーナGP",
    "Eifel Grand Prix": "アイフェルGP",
    "Sakhir Grand Prix": "サヒールGP",
    "70th Anniversary Grand Prix": "70周年記念GP",
    "Malaysian Grand Prix": "マレーシアGP",
    "Korean Grand Prix": "韓国GP",
    "Indian Grand Prix": "インドGP",
    "European Grand Prix": "ヨーロッパGP",
    "San Marino Grand Prix": "サンマリノGP",
    "Pacific Grand Prix": "パシフィックGP",
    "Argentine Grand Prix": "アルゼンチンGP",
    "South African Grand Prix": "南アフリカGP"
};

const toJapaneseTeamName = {
    "Red Bull Racing": "レッドブル レーシング",
    "Ferrari": "フェラーリ",
    "Mercedes": "メルセデス",
    "McLaren": "マクラーレン",
    "Aston Martin": "アストンマーティン",
    "Alpine F1 Team": "アルピーヌ",
    "Williams": "ウィリアムズ",
    "RB F1 Team": "RB（レーシングブルズ）",
    "Racing Bulls": "レーシングブルズ",
    "AlphaTauri": "アルファタウリ",
    "Toro Rosso": "トロロッソ",
    "Sauber": "ザウバー",
    "Kick Sauber": "キック・ザウバー",
    "Audi": "アウディ",
    "Haas F1 Team": "ハース",
    "Cadillac": "キャデラック",
    "Alfa Romeo": "アルファロメオ",
    "Racing Point": "レーシング・ポイント",
    "Renault": "ルノー",
    "Force India": "フォース・インディア",
    "Lotus F1": "ロータス",
    "Brawn": "ブラウンGP",
    "Toyota": "トヨタ",
    "Honda": "ホンダ",
    "BMW Sauber": "BMWザウバー",
    "Jordan": "ジョーダン",
    "BAR": "BAR",
    "Jaguar": "ジャガー",
    "Minardi": "ミナルディ",
    "Benetton": "ベネトン",
    "Tyrrell": "ティレル",
    "Brabham": "ブラバム",
    "Team Lotus": "チーム・ロータス"
};

const toJapaneseDriverName = {
    "max_verstappen": "マックス・フェルスタッペン",
    "tsunoda": "角田 裕毅",
    "perez": "セルジオ・ペレス",
    "lawson": "リアム・ローソン",
    "hadjar": "アイザック・ハジャー",
    "lindblad": "アービッド・リンドブラッド",
    "leclerc": "シャルル・ルクレール",
    "hamilton": "ルイス・ハミルトン",
    "sainz": "カルロス・サインツ",
    "russell": "ジョージ・ラッセル",
    "antonelli": "アンドレア・キミ・アントネッリ",
    "norris": "ランド・ノリス",
    "piastri": "オスカー・ピアストリ",
    "alonso": "フェルナンド・アロンソ",
    "stroll": "ランス・ストロール",
    "gasly": "ピエール・ガスリー",
    "doohan": "ジャック・ドゥーハン",
    "colapinto": "フランコ・コラピント",
    "ocon": "エステバン・オコン",
    "bearman": "オリバー・ベアマン",
    "albon": "アレクサンダー・アルボン",
    "hulkenberg": "ニコ・ヒュルケンベルグ",
    "bortoleto": "ガブリエル・ボルトレト",
    "bottas": "バルテリ・ボッタス",
    "zhou": "周 冠宇",
    "ricciardo": "ダニエル・リカルド",
    "kevin_magnussen": "ケビン・マグヌッセン",
    "vettel": "セバスチャン・ベッテル",
    "raikkonen": "キミ・ライコネン",
    "michael_schumacher": "ミハエル・シューマッハ",
    "senna": "アイルトン・セナ",
    "prost": "アラン・プロスト",
    "mansell": "ナイジェル・マンセル",
    "hakkinen": "ミカ・ハッキネン",
    "button": "ジェンソン・バトン",
    "webber": "マーク・ウェバー",
    "rosberg": "ニコ・ロズベルグ",
    "massa": "フェリペ・マッサ",
    "barrichello": "ルーベンス・バリチェロ",
    "kobayashi": "小林 可夢偉",
    "sato": "佐藤 琢磨",
    "nakajima": "中嶋 一貴",
    "satoru_nakajima": "中嶋 悟",
    "suzuki": "鈴木 亜久里",
    "katayama": "片山 右京"
};

function translateRaceName(enName) {
    return toJapaneseRaceName[enName] || enName.replace("Grand Prix", "GP");
}

function translateTeamName(enName) {
    return toJapaneseTeamName[enName] || enName;
}

function translateDriverName(driver) {
    return toJapaneseDriverName[driver.driverId] || `${driver.givenName} ${driver.familyName}`;
}

function translateStatus(status) {
    if (!status) return "";
    if (status === "Finished") return "完走";
    if (status === "Retired") return "リタイア";
    if (status === "Disqualified") return "失格";
    if (status === "Did not start") return "出走せず";
    if (status === "Did not qualify") return "予選不通過";
    if (status === "Collision" || status === "Collision damage") return "接触リタイア";
    if (status === "Accident") return "アクシデント";
    if (status === "Spun off") return "スピンアウト";
    if (status === "Engine") return "エンジントラブル";
    if (status === "Gearbox") return "ギアボックストラブル";
    if (status === "Hydraulics") return "油圧系トラブル";
    if (status === "Brakes") return "ブレーキトラブル";
    if (status === "Suspension") return "サスペンショントラブル";
    if (status === "Power Unit") return "パワーユニットトラブル";
    if (status === "Transmission") return "トランスミッション";
    if (status === "Electrical") return "電気系トラブル";
    if (status === "Overheating") return "オーバーヒート";
    if (status === "Puncture") return "パンク";
    if (status === "Wheel") return "ホイールトラブル";
    if (status.endsWith("Laps")) return status.replace("Laps", "周遅れ");
    if (status.endsWith("Lap")) return status.replace("Lap", "周遅れ");
    return status;
}

function renderApiTable(titleText, infoText, headers, rows) {
    const apiSection = document.getElementById("api-table-section");
    const apiTitle = document.getElementById("api-table-title");
    const apiInfo = document.getElementById("api-table-info");
    const apiHead = document.getElementById("api-table-head");
    const apiBody = document.getElementById("api-table-body");
    if (!apiSection || !apiTitle || !apiInfo || !apiHead || !apiBody) return;

    apiSection.style.display = "block";
    apiTitle.textContent = titleText;
    apiInfo.textContent = infoText;
    apiHead.textContent = "";
    apiBody.textContent = "";

    const trHead = document.createElement("tr");
    for (const h of headers) {
        const th = document.createElement("th");
        th.textContent = h;
        trHead.appendChild(th);
    }
    apiHead.appendChild(trHead);

    for (const row of rows) {
        const tr = document.createElement("tr");
        for (const cell of row) {
            const td = document.createElement("td");
            td.textContent = cell;
            tr.appendChild(td);
        }
        apiBody.appendChild(tr);
    }
}

const f1HistoryControls = document.getElementById("f1-history-controls");
const f1YearSelect = document.getElementById("f1-year-select");
const f1RoundSelect = document.getElementById("f1-round-select");
const f1LoadBtn = document.getElementById("f1-load-btn");

const suzukaScheduleControls = document.getElementById("suzuka-schedule-controls");
const suzukaYearSelect = document.getElementById("suzuka-year-select");
const suzukaLoadBtn = document.getElementById("suzuka-load-btn");
const suzukaOfficialLink = document.getElementById("suzuka-official-link");

function resetApiTable() {
    const apiSection = document.getElementById("api-table-section");
    const apiTitle = document.getElementById("api-table-title");
    const apiInfo = document.getElementById("api-table-info");
    const apiHead = document.getElementById("api-table-head");
    const apiBody = document.getElementById("api-table-body");

    if (apiHead) apiHead.textContent = "";
    if (apiBody) apiBody.textContent = "";
    if (apiInfo) apiInfo.textContent = "";
    if (apiTitle) apiTitle.textContent = "APIデータ";

    if (f1HistoryControls) f1HistoryControls.style.display = "none";
    if (suzukaScheduleControls) suzukaScheduleControls.style.display = "none";
    if (f1RoundSelect) {
        f1RoundSelect.textContent = "";
        const opt = document.createElement("option");
        opt.value = "last";
        opt.textContent = "最終戦 / 最新戦";
        f1RoundSelect.appendChild(opt);
    }

    if (apiSection) apiSection.style.display = "none";
}

const suzukaSchedules = {
    "2027": {
        url: "https://www.suzukacircuit.jp/calendar_s/index2027.html",
        races: [
            ["3月13日（土）・14日（日）", "4輪", "全日本スーパーフォーミュラ選手権 第1戦・第2戦"],
            ["4月9日（金）〜11日（日）", "4輪", "FIA F1世界選手権シリーズ Lenovo 日本グランプリレース"],
            ["7月2日（金）〜4日（日）", "2輪", "FIM世界耐久選手権 鈴鹿8時間耐久ロードレース 第48回大会"],
            ["7月31日（土）・8月1日（日）", "4輪", "AUTOBACS SUPER GT Round 4"],
            ["9月3日（金）〜5日（日）", "4輪", "Intercontinental GT Challenge 第5戦 第51回 SUZUKA 1000km"],
            ["10月2日（土）・3日（日）", "4輪", "ENEOS スーパー耐久シリーズ2027 第5戦 5時間耐久レース"],
            ["10月30日（土）・31日（日）", "2輪", "MFJ全日本ロードレース選手権 第7戦 第59回 MFJグランプリ"],
            ["11月27日（土）・28日（日）", "4輪", "全日本スーパーフォーミュラ選手権 第11戦・第12戦 JAF鈴鹿グランプリ"]
        ]
    },
    "2026": {
        url: "https://www.suzukacircuit.jp/calendar_s/",
        races: [
            ["3月27日（金）〜29日（日）", "4輪", "FIA F1世界選手権シリーズ 日本グランプリレース"],
            ["4月4日（土）・5日（日）", "4輪", "全日本スーパーフォーミュラ選手権 第1戦・第2戦"],
            ["5月23日（土）・24日（日）", "4輪", "ENEOS スーパー耐久シリーズ2026 鈴鹿5時間耐久レース"],
            ["7月17日（金）〜19日（日）", "2輪", "FIM世界耐久選手権 鈴鹿8時間耐久ロードレース 第47回大会"],
            ["8月22日（土）・23日（日）", "4輪", "AUTOBACS SUPER GT Round 5"],
            ["9月11日（金）〜13日（日）", "4輪", "Intercontinental GT Challenge SUZUKA 1000km"],
            ["10月31日（土）・11月1日（日）", "2輪", "MFJ全日本ロードレース選手権 MFJグランプリ"],
            ["11月21日（土）・22日（日）", "4輪", "全日本スーパーフォーミュラ選手権 JAF鈴鹿グランプリ"]
        ]
    }
};

function loadSuzukaSchedule(year = "2027") {
    const apiSection = document.getElementById("api-table-section");
    if (!apiSection) return;

    apiSection.style.display = "block";
    if (f1HistoryControls) f1HistoryControls.style.display = "none";
    if (suzukaScheduleControls) suzukaScheduleControls.style.display = "block";

    const scheduleData = suzukaSchedules[year] || suzukaSchedules["2027"];
    if (suzukaOfficialLink) {
        suzukaOfficialLink.href = scheduleData.url;
    }

    renderApiTable(
        "鈴鹿サーキット 年間レースカレンダー",
        `${year}年 主要開催予定レース（全${scheduleData.races.length}大会）`,
        ["開催日", "カテゴリー", "レース・イベント名"],
        scheduleData.races
    );
}

function handleSuzukaLinkClick(event) {
    event.preventDefault();
    if (suzukaYearSelect) suzukaYearSelect.value = "2027";
    loadSuzukaSchedule("2027");
}

if (f1YearSelect) {
    const latestOpt = document.createElement("option");
    latestOpt.value = "current";
    latestOpt.textContent = "最新シーズン";
    f1YearSelect.appendChild(latestOpt);

    for (let y = 2026; y >= 1950; y--) {
        const opt = document.createElement("option");
        opt.value = String(y);
        opt.textContent = `${y}年`;
        f1YearSelect.appendChild(opt);
    }
}

async function updateF1Rounds(year) {
    if (!f1RoundSelect) return;
    f1RoundSelect.textContent = "";

    const defaultOpt = document.createElement("option");
    defaultOpt.value = "last";
    defaultOpt.textContent = year === "current" ? "最新レース" : "最終戦";
    f1RoundSelect.appendChild(defaultOpt);

    try {
        const res = await fetch(`https://api.jolpi.ca/ergast/f1/${year}.json`);
        const data = await res.json();
        const races = data.MRData.RaceTable.Races;

        for (const r of races) {
            const opt = document.createElement("option");
            opt.value = r.round;
            opt.textContent = `第${r.round}戦 ${translateRaceName(r.raceName)}`;
            f1RoundSelect.appendChild(opt);
        }
    } catch (err) {
        console.error("レース一覧の取得失敗:", err);
    }
}

async function loadF1Results(year = "current", round = "last") {
    const apiSection = document.getElementById("api-table-section");
    const apiTitle = document.getElementById("api-table-title");
    const apiInfo = document.getElementById("api-table-info");
    if (!apiSection || !apiTitle || !apiInfo) return;

    apiSection.style.display = "block";
    if (f1HistoryControls) f1HistoryControls.style.display = "block";
    if (suzukaScheduleControls) suzukaScheduleControls.style.display = "none";
    apiTitle.textContent = "F1 レースリザルト";
    apiInfo.textContent = "読み込み中...";

    try {
        const url = `https://api.jolpi.ca/ergast/f1/${year}/${round}/results.json`;
        const res = await fetch(url);
        const data = await res.json();

        const race = data.MRData.RaceTable.Races[0];
        if (!race) {
            apiInfo.textContent = "このレースのデータはまだありません。";
            return;
        }

        const jpRaceName = translateRaceName(race.raceName);

        const rows = race.Results.map((r) => [
            r.positionText === "R" ? "リタイア" : r.positionText,
            r.number,
            translateDriverName(r.Driver),
            translateTeamName(r.Constructor.name),
            r.points,
            r.Time ? r.Time.time : translateStatus(r.status)
        ]);

        renderApiTable(
            "F1 レースリザルト",
            `${race.season}年 第${race.round}戦 ${jpRaceName}（${race.date}）`,
            ["順位", "カーNo.", "ドライバー", "コンストラクター", "ポイント", "タイム / 状況"],
            rows
        );
    } catch (err) {
        apiInfo.textContent = "F1データの取得に失敗しました。";
        console.error(err);
    }
}

async function handleF1LinkClick(event) {
    event.preventDefault();
    if (f1YearSelect) f1YearSelect.value = "current";
    await updateF1Rounds("current");
    await loadF1Results("current", "last");
}

async function handleCarLinkClick(event) {
    event.preventDefault();
    const apiSection = document.getElementById("api-table-section");
    const apiTitle = document.getElementById("api-table-title");
    const apiInfo = document.getElementById("api-table-info");
    if (!apiSection || !apiTitle || !apiInfo) return;

    apiSection.style.display = "block";
    if (f1HistoryControls) f1HistoryControls.style.display = "none";
    if (suzukaScheduleControls) suzukaScheduleControls.style.display = "none";
    apiTitle.textContent = "トヨタ 国内車種一覧";
    apiInfo.textContent = "読み込み中...";

    try {
        const url = "https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/toyota?format=json";
        const res = await fetch(url);
        const data = await res.json();

        const apiDomesticList = [];
        const seen = new Set();

        for (const m of data.Results) {
            const jpName = toDomesticName[m.Model_Name];
            if (jpName && !seen.has(jpName)) {
                seen.add(jpName);
                apiDomesticList.push({
                    name: jpName,
                    source: "API取得（国内仕様名に変換）"
                });
            }
        }

        const combinedList = [
            ...apiDomesticList,
            ...extraDomesticModels
                .filter((item) => !seen.has(item.name))
                .map((item) => ({
                    name: item.name,
                    source: item.category
                }))
        ];

        const rows = combinedList.map((item, i) => [
            i + 1,
            "トヨタ",
            item.name,
            item.source
        ]);

        renderApiTable(
            "トヨタ 国内車種一覧",
            `国内販売・歴代モデル（全${rows.length}車種）`,
            ["#", "メーカー", "車種名（国内版）", "区分・データ元"],
            rows
        );
    } catch (err) {
        apiInfo.textContent = "車種データの取得に失敗しました。";
        console.error(err);
    }
}

showWelcomeMessage();
showFavorites();

const askForm = document.getElementById("ask-form");
const questionEl = document.getElementById("question");
const cityEl = document.getElementById("city");
const clearBtn = document.getElementById("clear-button");
const filterWordEl = document.getElementById("filter-word");
const suzukaScheduleLink = document.getElementById("suzuka-schedule-link");
const f1ApiLink = document.getElementById("f1-api-link");
const carApiLink = document.getElementById("car-api-link");

if (askForm) askForm.addEventListener("submit", send);
if (questionEl) {
    questionEl.addEventListener("input", showLength);
    questionEl.addEventListener("input", clearError);
}
if (cityEl) cityEl.addEventListener("change", clearError);
if (clearBtn) clearBtn.addEventListener("click", clearLog);
if (filterWordEl) filterWordEl.addEventListener("input", showFavorites);
if (suzukaScheduleLink) suzukaScheduleLink.addEventListener("click", handleSuzukaLinkClick);
if (f1ApiLink) f1ApiLink.addEventListener("click", handleF1LinkClick);
if (carApiLink) carApiLink.addEventListener("click", handleCarLinkClick);

document.querySelectorAll(".api-reset-btn").forEach((btn) => {
    btn.addEventListener("click", resetApiTable);
});

if (suzukaLoadBtn) {
    suzukaLoadBtn.addEventListener("click", () => {
        const year = suzukaYearSelect ? suzukaYearSelect.value : "2027";
        loadSuzukaSchedule(year);
    });
}

if (f1YearSelect) {
    f1YearSelect.addEventListener("change", () => {
        updateF1Rounds(f1YearSelect.value);
    });
}

if (f1LoadBtn) {
    f1LoadBtn.addEventListener("click", () => {
        const year = f1YearSelect ? f1YearSelect.value : "current";
        const round = f1RoundSelect ? f1RoundSelect.value : "last";
        loadF1Results(year, round);
    });
}

// --- 撮った写真ギャラリー（Googleドライブ＋GAS連携） ---
const GAS_PHOTO_API_URL = "https://script.google.com/macros/s/AKfycbxQRSFvowMMzeEDu8yiwnZ69PbmIwVaaJxzyevXXPTCAIxwkPQ8t0931PLRurqZm0Va/exec";

async function loadTakenPhotos() {
    const galleryEl = document.getElementById("taken-gallery");
    const statusEl = document.getElementById("taken-photo-status");
    if (!galleryEl || !statusEl) return;

    try {
        const res = await fetch(GAS_PHOTO_API_URL);
        if (!res.ok) {
            throw new Error("通信に失敗しました");
        }
        const data = await res.json();
        const photos = Array.isArray(data.photos) ? data.photos : [];

        if (photos.length === 0) {
            statusEl.textContent = "フォルダ内に写真が見つかりませんでした。";
            galleryEl.innerHTML = "";
            return;
        }

        statusEl.textContent = `${photos.length}枚の写真を表示中`;
        galleryEl.innerHTML = "";

        photos.forEach((photo) => {
            const card = document.createElement("div");
            card.className = "taken-card";

            const img = document.createElement("img");
            img.src = photo.url;
            img.alt = photo.name || "撮った写真";
            img.loading = "lazy";

            const caption = document.createElement("p");
            caption.textContent = photo.name || "";

            card.appendChild(img);
            card.appendChild(caption);
            galleryEl.appendChild(card);
        });
    } catch (err) {
        console.error(err);
        statusEl.textContent = "写真の読み込みに失敗しました。GASの公開設定を確認してください。";
    }
}

loadTakenPhotos();

// --- 写真クリックで拡大表示（ライトボックス） ---
(function initPhotoLightbox() {
    const lightbox = document.getElementById("photo-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!lightbox || !lightboxImg || !closeBtn) return;

    function openLightbox(imgEl) {
        const src = imgEl.currentSrc || imgEl.src;
        if (!src) return;

        const card = imgEl.closest(".oshi-card, .taken-card");
        const cardText = card ? card.querySelector("p")?.textContent?.trim() : "";
        const captionText = cardText || imgEl.alt || "";

        lightboxImg.src = src;
        lightboxImg.alt = imgEl.alt || "拡大写真";
        if (lightboxCaption) {
            lightboxCaption.textContent = captionText;
            lightboxCaption.style.display = captionText ? "block" : "none";
        }

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImg.src = "";
    }

    document.addEventListener("click", (event) => {
        const targetImg = event.target.closest("#oshi img, #taken-gallery img");
        if (targetImg) {
            event.preventDefault();
            openLightbox(targetImg);
            return;
        }

        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    closeBtn.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
            closeLightbox();
        }
    });
})();