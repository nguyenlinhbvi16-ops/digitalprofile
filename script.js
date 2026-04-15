const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

/* 🎆 CONFETTI */
function confettiBurst() {
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            size: Math.random() * 6 + 3,
            speedX: (Math.random() - 0.5) * 8,
            speedY: (Math.random() - 0.5) * 8,
            color: `hsl(${Math.random()*360},100%,50%)`
        });
    }
}

/* 🎯 POPUP */
function showPopup(text) {
    const popup = document.getElementById("popup");
    popup.innerText = text;
    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 2500);
}

/* 📩 TELEGRAM */
function sendMessage() {
    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    if (!name || !message) {
        showPopup("⚠️ Vui lòng nhập đầy đủ!");
        return;
    }

    const token = "8369486164:AAFYCB0gey4VmBV19267k-wfLAswd1U1yt8";
    const chat_id = "8664205585";

    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            chat_id: chat_id,
            text: `📩 Tin nhắn mới:\n👤 ${name}\n💬 ${message}`
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            showPopup("✅ Gửi thành công!");
            document.getElementById("name").value = "";
            document.getElementById("message").value = "";
        } else {
            showPopup("❌ Gửi thất bại!");
        }
    })
    .catch(() => {
        showPopup("❌ Lỗi kết nối!");
    });
}

/* 🎮 GAME */
let score = 0;
let gameInterval;

function startGame() {
    score = 0;
    document.getElementById("score").innerText = score;

    const area = document.getElementById("game-area");
    area.innerHTML = "";

    clearInterval(gameInterval);
    gameInterval = setInterval(createHeart, 800);
}

function createHeart() {
    const area = document.getElementById("game-area");

    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";
    heart.style.left = Math.random() * 90 + "%";

    heart.onclick = () => {
        score++;
        document.getElementById("score").innerText = score;
        heart.remove();
        confettiBurst();
    };

    area.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}

/* 🎬 ANIMATION */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);

        if (p.y > canvas.height) {
            confetti.splice(i, 1);
        }
    });

    requestAnimationFrame(animate);
}
animate();

/* 🔘 POPUP KHI BẤM NÚT */
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", () => {
        showPopup("🔗 Đang mở liên kết...");
    });
});