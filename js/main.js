console.log("main.js を読み込みました");

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、こんにちは！ 好きなものの欄も見ていってください。";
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
    // 吹き出しの部品（pタグ）を作る
    const bubble = document.createElement("p");
    // 吹き出しの中に文章を入れる
    bubble.textContent = text;
    // 吹き出しにデザイン用のclassを付ける
    bubble.className = "bubble " + who;
    // 作った吹き出しをlogの中に追加する
    const log = document.getElementById("log");
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
}

function answer() {
    const questionInput = document.getElementById("question");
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
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

// 天気の API の返事から、使う値だけを写した（仮のデータ）
const weather = {
    daily: {
        time: ["2026-12-04", "2026-12-05"],
        temperature_2m_max: [12.3, 13.4],
        temperature_2m_min: [3.4, 2.5]
    }
};
console.log(weather.daily.temperature_2m_max[0]);
console.log(weather.daily.temperature_2m_min[1]);

const favorites = [
    { name: "一眼レフカメラ", comment: "シャッター音とファインダー越しに狙う感覚が最高です。" },
    { name: "超望遠ズームレンズ", comment: "遠くの被写体も迫力満点に切り取れます。" },
    { name: "広角ズームレンズ", comment: "風景やマシン全体をダイナミックに撮るときに欠かせません。" },
    { name: "F1・モータースポーツ", comment: "マシンの音やスピード感、レースの駆け引きが好きです。" },
    { name: "スポーツカー・MT車", comment: "車好きとして車種や走りの違いを見るのも楽しいです。" }
];

// 入力欄に打たれた言葉を取り出す
// 今表示されているおすすめ一覧を空にする
// favorites の中身を1つずつ確認する
// 言葉が空か、name または comment にその言葉が含まれていれば、カードを作って表示エリアに追加する
function showFavorites() {
    const keyword = document.getElementById("filter-word").value;
    const recommend = document.getElementById("recommend");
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

showFavorites();

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);
document.getElementById("filter-word").addEventListener("input", showFavorites);