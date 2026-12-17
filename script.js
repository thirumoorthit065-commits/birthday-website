
/* =====================================
   GRAND WEDDING WEBSITE
===================================== */

let weddingEntered = false;
let currentPage = 0;

const welcome = document.getElementById("welcome");
const main = document.getElementById("mainContent");
const enterBtn = document.getElementById("enterBtn");

const musicAudio = document.getElementById("weddingAudio");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;
let pages = [];


/* =====================================
   INITIALIZE WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (!welcome || !main) {
        console.error("Welcome or mainContent element missing!");
        return;
    }

    // Get all wedding pages
    pages = Array.from(
        main.querySelectorAll(":scope > section, :scope > footer")
    );

    // Initially hide main content
    main.style.display = "none";

    // Remove active class from all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    console.log("Wedding website initialized!");
    console.log("Total pages:", pages.length);

});


/* =====================================
   MUSIC ON / OFF
===================================== */

async function toggleMusic() {

    if (!musicAudio) {
        console.error("Wedding audio not found!");
        return;
    }

    if (musicAudio.paused) {

        try {

            await musicAudio.play();

            musicPlaying = true;

            if (musicBtn) {
                musicBtn.innerHTML = "🔊 MUSIC ON";
            }

        } catch (error) {

            console.error("Music playback failed:", error);

            if (musicBtn) {
                musicBtn.innerHTML = "🎵 TAP TO PLAY";
            }

        }

    } else {

        musicAudio.pause();

        musicPlaying = false;

        if (musicBtn) {
            musicBtn.innerHTML = "🎵 MUSIC OFF";
        }

    }
}


/* Update music button if audio is stopped */

if (musicAudio) {

    musicAudio.addEventListener("play", () => {

        musicPlaying = true;

        if (musicBtn) {
            musicBtn.innerHTML = "🔊 MUSIC ON";
        }

    });

    musicAudio.addEventListener("pause", () => {

        musicPlaying = false;

        if (musicBtn) {
            musicBtn.innerHTML = "🎵 MUSIC OFF";
        }

    });

    musicAudio.addEventListener("error", () => {

        console.error("Audio file could not be loaded!");

        if (musicBtn) {
            musicBtn.innerHTML = "❌ SONG ERROR";
        }

    });

}


/* =====================================
   GOLDEN PARTICLES
===================================== */

const particleContainer = document.getElementById("particles");

if (particleContainer) {

    for (let i = 0; i < 65; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (4 + Math.random() * 8) + "s";

        particle.style.animationDelay =
            Math.random() * 8 + "s";

        particleContainer.appendChild(particle);

    }

}


/* =====================================
   FLOWER PETALS
===================================== */

const petalContainer = document.getElementById("petals");

if (petalContainer) {

    const flowers = ["✿", "❀", "✽"];

    for (let i = 0; i < 22; i++) {

        const petal = document.createElement("div");

        petal.className = "petal";

        petal.innerHTML =
            flowers[Math.floor(Math.random() * flowers.length)];

        petal.style.left = Math.random() * 100 + "%";

        petal.style.fontSize =
            (12 + Math.random() * 15) + "px";

        petal.style.animationDuration =
            (7 + Math.random() * 10) + "s";

        petal.style.animationDelay =
            Math.random() * 10 + "s";

        petalContainer.appendChild(petal);

    }

}


/* =====================================
   PAGE NAVIGATION
===================================== */

function showPage(index) {

    if (!pages.length) {

        console.error("No wedding pages found!");

        return;
    }

    if (index < 0 || index >= pages.length) {
        return;
    }

    currentPage = index;

    // Hide all pages and activate selected page
    pages.forEach((page, i) => {

        page.classList.remove("active");

        if (i === index) {
            page.classList.add("active");
        }

    });

    updateNavigation();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================
   BACK AND NEXT BUTTONS
===================================== */

function updateNavigation() {

    if (!main) return;

    let nav = main.querySelector(".page-navigation");

    if (!nav) {

        nav = document.createElement("div");

        nav.className = "page-navigation";

        main.appendChild(nav);

    }

    nav.innerHTML = `

        <button id="prevBtn"
            ${currentPage === 0 ? "disabled" : ""}>
            ← BACK
        </button>

        <span class="page-number">
            ${String(currentPage + 1).padStart(2, "0")}
            / ${String(pages.length).padStart(2, "0")}
        </span>

        <button id="nextBtn">
            ${currentPage === pages.length - 1
                ? "FINISH ✦"
                : "NEXT →"}
        </button>

    `;

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    prevBtn.onclick = () => {

        showPage(currentPage - 1);

    };

    nextBtn.onclick = () => {

        if (currentPage < pages.length - 1) {

            showPage(currentPage + 1);

        } else {

            showPage(0);

        }

    };

}


/* =====================================
   GRAND WEDDING ENTRY
===================================== */

function enterWedding() {

    if (weddingEntered) return;

    if (!welcome || !main) {

        console.error("Welcome or main content missing!");

        return;
    }

    if (!pages.length) {

        pages = Array.from(
            main.querySelectorAll(":scope > section, :scope > footer")
        );

    }

    if (!pages.length) {

        console.error("Wedding pages not found!");

        return;
    }

    weddingEntered = true;

    if (enterBtn) {
        enterBtn.disabled = true;
    }

    // Start palace door opening animation
    welcome.classList.add("open");

    // Wait for door animation
    setTimeout(() => {

        welcome.style.display = "none";

        main.style.display = "block";

        // Show first wedding page
        showPage(0);

        console.log("Wedding main page opened!");

    }, 2600);

}


/* =====================================
   WEDDING DATE
   10 FEBRUARY 2027 - 5:00 AM
===================================== */

const weddingDate = new Date(2027, 1, 10, 5, 0, 0);

const displayDate = document.getElementById("displayDate");

if (displayDate) {

    displayDate.innerText =
        weddingDate.toLocaleDateString("en-IN", {

            day: "numeric",
            month: "long",
            year: "numeric"

        });

}


/* =====================================
   COUNTDOWN
===================================== */

function updateCountdown() {

    const difference =
        weddingDate.getTime() - Date.now();

    const ids = [
        "days",
        "hours",
        "minutes",
        "seconds"
    ];

    if (difference <= 0) {

        ids.forEach(id => {

            const element = document.getElementById(id);

            if (element) {
                element.innerText = "00";
            }

        });

        return;
    }

    const values = [

        Math.floor(difference / 86400000),

        Math.floor(
            (difference % 86400000) / 3600000
        ),

        Math.floor(
            (difference % 3600000) / 60000
        ),

        Math.floor(
            (difference % 60000) / 1000
        )

    ];

    ids.forEach((id, i) => {

        const element = document.getElementById(id);

        if (element) {

            element.innerText =
                String(values[i]).padStart(2, "0");

        }

    });

}


/* =====================================
   START COUNTDOWN
===================================== */

updateCountdown();

setInterval(updateCountdown, 1000);
