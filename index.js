const fs = require("fs");
const player = require("play-sound")();

const folderName = "./sounds/";
const arr = fs.readdirSync(folderName);

const letters = [
  // স্বরবর্ণ
  "অ",
  "আ",
  "ই",
  "ঈ",
  "উ",
  "ঊ",
  "ঋ",
  "এ",
  "ঐ",
  "ও",
  "ঔ",

  // ব্যঞ্জনবর্ণ
  "ক",
  "খ",
  "গ",
  "ঘ",
  "ঙ",
  "চ",
  "ছ",
  "জ",
  "ঝ",
  "ঞ",
  "ট",
  "ঠ",
  "ড",
  "ঢ",
  "ণ",
  "ত",
  "থ",
  "দ",
  "ধ",
  "ন",
  "প",
  "ফ",
  "ব",
  "ভ",
  "ম",
  "য",
  "র",
  "ল",
  "হ",
  "শ",
  "ষ",
  "স",
  "ড়",
  "ঢ়",
  "য়",
  "ৎ",
  "ং",
  "ঃ",
  "ঁ",
];

const checkList = [];
const interval = setInterval(() => {
  const file = arr[Math.floor(Math.random() * arr.length)];

  playAudio(file);
}, 1000);

function playAudio(filename) {
  player.play(folderName + filename, (err) => {
    if (err) console.error(err);
  });
  checkList.push(letters[arr.indexOf(filename)]);
}

setTimeout(() => {
  clearInterval(interval);
  fs.writeFileSync("text.txt", checkList.join(", "), "utf8");
}, 61000);
