
function showSurprise() {

    document.getElementById("message").innerHTML =
        "I LOVE YOU AMMA! ❤️🌸 " +
        "May your life always be filled with happiness. " +
        "Happy Birthday! 🎂💗";

}

const heartContainer = document.querySelector(".hearts");

const flowers = ["🌸", "💗", "🌷", "💕", "🌺"];

function createFlower() {

    const flower = document.createElement("span");

    flower.classList.add("falling");

    flower.innerHTML =
        flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize =
        Math.random() * 20 + 15 + "px";

    flower.style.animationDuration =
        Math.random() * 3 + 4 + "s";

    heartContainer.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 7000);
}

setInterval(createFlower, 500);

function blowCandles() {

    document.querySelectorAll(".flame").forEach(flame => {
        flame.classList.add("off");
    });

    document.getElementById("wish").innerHTML =
        "Your wish will come true, Amma! ❤️✨";
}
function toggleMusic() {
    const song = document.getElementById("birthdaySong");
    const button = document.getElementById("musicBtn");

    if (song.paused) {
        song.play();
        button.innerHTML = "⏸ Pause Music";
    } else {
        song.pause();
        button.innerHTML = "🎵 Play Music";
    }
}
function toggleMusic() {
    const song = document.getElementById("birthdaySong");
    const button = document.getElementById("musicBtn");

    if (song.paused) {
        song.play().then(() => {
            button.classList.add("playing");
            button.innerHTML = "🎶";
        }).catch(() => {
            alert("Unable to play music. Check the file.");
        });
    } else {
        song.pause();
        button.classList.remove("playing");
        button.innerHTML = "🎵";
    }
}
document.getElementById("openSurprise").addEventListener("click", () => {
    document.getElementById("welcomeScreen").style.display = "none";

    const song = document.getElementById("birthdaySong");
    song.play().catch(() => {
        console.log("Tap the music button to play the song.");
    });
});
function launchConfetti() {
    const emojis = ["💗", "✨", "🎉", "🌸", "🎊"];

    for (let i = 0; i < 50; i++) {
        const piece = document.createElement("span");

        piece.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 6000);
    }
}

document.getElementById("openSurprise")
    .addEventListener("click", launchConfetti);
    document.getElementById("letterBtn")
    .addEventListener("click", function () {
        const letter = document.getElementById("birthdayLetter");

        letter.hidden = !letter.hidden;

        this.textContent = letter.hidden
            ? "💌 Read My Letter"
            : "💗 Close Letter";
    });
    const birthday = new Date(2026, 11, 26, 0, 0, 0);

function updateCountdown() {
    const remaining = birthday - new Date();
    const display = document.getElementById("countdown");

    if (remaining <= 0) {
        display.textContent = "Happy Birthday Amma! 🎂❤️";
        return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor(remaining / 3600000) % 24;
    const minutes = Math.floor(remaining / 60000) % 60;
    const seconds = Math.floor(remaining / 1000) % 60;

    display.textContent =
        `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
const memoryPhotos = [
    "images/photo1.webp",
    "images/photo2.webp",
    "images/photo3.webp",
    "images/photo4.webp",
    "images/photo5.jpg"
];

let memoryIndex = 0;

function changePhoto(direction) {
    memoryIndex =
        (memoryIndex + direction + memoryPhotos.length)
        % memoryPhotos.length;

    document.getElementById("memoryPhoto").src =
        memoryPhotos[memoryIndex];
}
document.getElementById("giftBox")
    .addEventListener("click", function () {

        document.getElementById("giftMessage")
            .hidden = false;

        this.textContent = "💝";
        this.style.animation = "none";

        if (typeof launchConfetti === "function") {
            launchConfetti();
        }
    });

function showFinalMessage() {
    const message = document.getElementById("hidden-message");

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Falling flower petals
function createPetal() {
    const section = document.getElementById("final-surprise");

    if (!section) return;

    const petal = document.createElement("div");

    petal.className = "petal";
    petal.innerHTML = ["🌸", "🌹", "💗", "🌷"][
        Math.floor(Math.random() * 4)
    ];

    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (15 + Math.random() * 20) + "px";
    petal.style.animationDuration = (5 + Math.random() * 5) + "s";

    section.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);
}

setInterval(createPetal, 400);
