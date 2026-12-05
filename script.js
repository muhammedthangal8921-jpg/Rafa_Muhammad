const correctPassword = "Rafa123";

const passwordScreen = document.getElementById("password-screen");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("passInput");
const message = document.getElementById("msg");
const mainContent = document.getElementById("main-content");

passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkPass();
});

passwordInput.addEventListener("input", () => {
    message.textContent = "";
});

function checkPass() {
    if (passwordInput.value === correctPassword) {
        const reveal = document.getElementById("unlockReveal");
        reveal.classList.add("is-active");
        passwordScreen.classList.add("is-opening");

        setTimeout(() => {
            mainContent.classList.add("is-visible");
            mainContent.setAttribute("aria-hidden", "false");
        }, 650);

        createPetals();
        createMessages();
        startNightSky();
        startFinalText();

        setTimeout(() => {
            document.querySelector(".names").classList.add("is-blooming");
        }, 900);

        setTimeout(() => {
            passwordScreen.style.display = "none";
            reveal.classList.remove("is-active");
            reveal.setAttribute("aria-hidden", "true");
        }, 2300);
    } else {
        message.textContent = "That is not the secret. Try once more, my love.";
        passwordInput.setAttribute("aria-invalid", "true");
        passwordInput.select();
    }
}

function createPetals() {
    const container = document.getElementById("petals");
    container.replaceChildren();

    for (let i = 0; i < 22; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.setProperty("--duration", `${8 + Math.random() * 8}s`);
        petal.style.setProperty("--delay", `${Math.random() * -12}s`);
        petal.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
        container.appendChild(petal);
    }
}

function createMessages() {
    const messages = [
        "Every star led me to you",
        "My heart feels at home with you",
        "In every tomorrow, choose us",
        "You make ordinary moments eternal",
        "Rafa, you are my forever"
    ];
    const positions = [
        ["8%", "25%"],
        ["78%", "29%"],
        ["5%", "68%"],
        ["79%", "66%"],
        ["42%", "82%"]
    ];
    const container = document.getElementById("loveMessages");
    container.replaceChildren();

    messages.forEach((text, index) => {
        const item = document.createElement("div");
        item.className = "message";
        item.textContent = text;
        item.style.left = positions[index][0];
        item.style.top = positions[index][1];
        item.style.animationDelay = `${index * 1.15}s`;
        container.appendChild(item);
    });
}

function startNightSky() {
    const canvas = document.getElementById("nightCanvas");
    const ctx = canvas.getContext("2d");
    let stars = [];
    let width = 0;
    let height = 0;

    function resize() {
        const scale = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * scale;
        canvas.height = height * scale;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);

        stars = Array.from({ length: Math.min(140, Math.floor(width * height / 9000)) }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.1 + .15,
            opacity: Math.random() * .55 + .15,
            pulse: Math.random() * Math.PI * 2
        }));
    }

    function animate(time = 0) {
        ctx.clearRect(0, 0, width, height);
        stars.forEach((star) => {
            const twinkle = .5 + Math.sin(time * .0012 + star.pulse) * .5;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 218, 232, ${star.opacity * twinkle})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }

    resize();
    animate();
    window.addEventListener("resize", resize);
}

function startFinalText() {
    const target = document.getElementById("finalText");
    const text = "With all my heart";
    let index = 0;
    target.textContent = "";

    setTimeout(() => {
        const interval = setInterval(() => {
            target.textContent += text[index];
            index++;
            if (index >= text.length) clearInterval(interval);
        }, 85);
    }, 1700);
}

const loveDialog = document.getElementById("loveDialog");
document.getElementById("loveNoteButton").addEventListener("click", () => {
    if (typeof loveDialog.showModal === "function") {
        loveDialog.showModal();
    }
});

document.querySelector(".dialog-close").addEventListener("click", () => loveDialog.close());

loveDialog.addEventListener("click", (event) => {
    if (event.target === loveDialog) loveDialog.close();
});