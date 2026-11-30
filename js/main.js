console.log("main.js を読み込みました");

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、こんにちは！ 好きなものの欄も見ていってください。";
}
const hobbyWords = ["趣味", "好きなこと", "休みの日", "休日","料理"];
const foodWords = ["食べ物", "ごはん", "好きな料理", "好物"];
const universityWords = ["大学", "学校", "勉強", "平日"];
const jobWords = ["バイト", "アルバイト", "仕事", "金曜"];
const carWords = ["車", "バイク", "F1", "モータースポーツ", "レース"];

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");
    replyBox.classList.remove("unknown");
    let message = "";

    if (hasWord(question, hobbyWords)) {
        message = "趣味はカメラでの写真撮影やF1観戦、料理などです。";
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "苦手な食べ物はセロリです。";
    } else if (hasWord(question, foodWords)) {
        message = "好きな食べ物は焼肉、蟹、ラーメンです！";
    } else if (hasWord(question, universityWords)) {
        message = "月曜から金曜の平日は大学に通っています。";
    } else if (hasWord(question, jobWords)) {
        message = "金曜日の大学帰りや、土日祝日にアルバイトをしています。";
    } else if (hasWord(question, carWords)) {
        message = "車やバイク、F1などのモータースポーツが大好きで、よく公式サイトも見ています。";
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }

    replyBox.textContent = message;
}