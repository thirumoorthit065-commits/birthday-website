
const heartRain = document.getElementById("heartRain");

const symbols = [
    "❤️", "💗", "💕", "💖",
    "💘", "💝", "🎂", "🧁"
];

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "falling-heart";

    heart.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    const size = Math.random() * 20 + 15;
    heart.style.fontSize = size + "px";

    const duration = Math.random() * 4 + 5;

    heart.style.animationDuration = duration + "s";

    heartRain.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Initial falling hearts
for (let i = 0; i < 40; i++) {
    setTimeout(createHeart, i * 120);
}

// Continuous heart rain
setInterval(createHeart, 200);

console.log("❤️ HEART RAIN STARTED!");
