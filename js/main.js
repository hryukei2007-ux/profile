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

function answer() {
    const questionInput = document.getElementById("question");
    if (!questionInput) return;
    const question = questionInput.value;
    addMessage(question, "user");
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

function send(event) {
    event.preventDefault();
    answer();
    const questionInput = document.getElementById("question");
    if (questionInput) questionInput.value = "";
    showLength();
    count = count + 1;
    const sentCountEl = document.getElementById("sent-count");
    if (sentCountEl) {
        sentCountEl.textContent = "送った回数：" + count + "回";
    }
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

showFavorites();

const askForm = document.getElementById("ask-form");
const questionEl = document.getElementById("question");
const clearBtn = document.getElementById("clear-button");
const filterWordEl = document.getElementById("filter-word");
const f1ApiLink = document.getElementById("f1-api-link");
const carApiLink = document.getElementById("car-api-link");

if (askForm) askForm.addEventListener("submit", send);
if (questionEl) questionEl.addEventListener("input", showLength);
if (clearBtn) clearBtn.addEventListener("click", clearLog);
if (filterWordEl) filterWordEl.addEventListener("input", showFavorites);
if (f1ApiLink) f1ApiLink.addEventListener("click", handleF1LinkClick);
if (carApiLink) carApiLink.addEventListener("click", handleCarLinkClick);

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