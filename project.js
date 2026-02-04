const emojis = [
    { symbol: "😀", name: "Grinning Face" },
    { symbol: "😂", name: "Face with Tears of Joy" },
    { symbol: "😍", name: "Heart Eyes" },
    { symbol: "😎", name: "Cool Face" },
    { symbol: "🤔", name: "Thinking Face" },
    { symbol: "😴", name: "Sleeping Face" },
    { symbol: "😡", name: "Angry Face" },
    { symbol: "🥳", name: "Party Face" },
    { symbol: "🤖", name: "Robot" },
    { symbol: "👻", name: "Ghost" },
    { symbol: "🤕", name: "illness" },
    { symbol: "🤡", name: "jocker Face" },
    { symbol: "😈", name: "cunning Face" },
    { symbol: "🙈", name: "see good" },
    { symbol: "🙉", name: "hear good" }
];

const emojiBox = document.getElementById("emojiBox");
const emojiName = document.getElementById("emojiName");
const button = document.getElementById("generateBtn");

button.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    emojiBox.textContent = emojis[randomIndex].symbol;
    emojiName.textContent = emojis[randomIndex].name;
});
