const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// ===============================
// CANVAS
// ===============================

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

// ===============================
// FARE
// ===============================

const mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    down: false
};

// ===============================
// SİLAH SİSTEMİ
// ===============================

let weapon = "whip"; // whip veya gun

window.addEventListener("keydown", (e) => {

    if (e.key === "1") {
        weapon = "whip";
    }

    if (e.key === "2") {
        weapon = "gun";
    }

});

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener("mousedown", (e) => {

    if (e.button !== 0) return;

    if (weapon === "whip") {

        mouse.down = true;

    } else {

        const startX = 80;
        const startY = canvas.height - 80;

        const angle = Math.atan2(
            mouse.y - startY,
            mouse.x - startX
        );

        bullets.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle) * 18,
            vy: Math.sin(angle) * 18
        });

    }

});

window.addEventListener("mouseup", () => {
    mouse.down = false;
});

// ===============================
// TENNIS BIRD RESMİ
// ===============================

const enemyImg = new Image();
enemyImg.src = "enemy.png";

const gunImg = new Image();
gunImg.src = "gun.png";


// ===============================
// KIRBAÇ AYARLARI
// ===============================

const SEGMENTS = 10;
const LENGTH = 14;

const segments = [];

for (let i = 0; i < SEGMENTS; i++) {

    segments.push({
        x: canvas.width / 2,
        y: canvas.height / 2 + i * LENGTH,
        vx: 0,
        vy: 0
    });

}

// ===============================
// TENNIS BIRD
// ===============================

const ball = {
    x: canvas.width * 0.65,
    y: canvas.height * 0.45,
    r: 40,
    vx: 0,
    vy: 0
};


// ===============================
// MERMİLER
// ===============================

const bullets = [];

// ===============================
// PARÇACIKLAR
// ===============================

const bloodParticles = [];
// ===============================
// YILDIZ SİSTEMİ
// ===============================

let starLevel = 2;
let starTimer = 0;

// ===============================
// KONUŞMA YAZILARI
// ===============================

const hitTexts = [];

const phrases = [
    "ABİ YAPMA!",
    "ABİ ACIYO!",
    "YETER!",
    "CANIM YANDI!",
    "İMDAT!",
    "OFFF!",
    "LÜTFEN!",
    "AAAA!",
    "VURMA!",
    "😭",
    "ABİMİ ÇAĞIRIRIM!",
    "ABİ YAPMA ABİMİ ÇAĞIRIRIM GÖRÜRSÜN!"
];



// ===============================
// BULUTLAR
// ===============================

const clouds = [];

for (let i = 0; i < 6; i++) {

    clouds.push({
        x: Math.random() * canvas.width,
        y: 40 + Math.random() * 180,
        speed: 0.3 + Math.random() * 0.4,
        size: 40 + Math.random() * 30
    });

}

// ===============================
// YILDIZLAR
// ===============================

const stars = [];

for (let i = 0; i < 120; i++) {

    stars.push({

        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.6),

        r: Math.random() * 2 + 1

    });

}
// ===============================
// GÜN / GECE DÖNGÜSÜ
// ===============================

let dayTime = 0;

const DAY_LENGTH = 70;

function updateDayNight() {

    dayTime += 0.002;

    if (dayTime >= 1) {
        dayTime = 0;
    }

}

// ===============================
// KIRBAÇ FİZİĞİ
// ===============================

function updateWhip() {

    // Sol tık basılıysa ilk nokta fareyi takip eder
    if (mouse.down) {

        segments[0].x = mouse.x;
        segments[0].y = mouse.y;

        segments[0].vx = 0;
        segments[0].vy = 0;

    }

    // İlk nokta sabit, diğer segmentler fizik uygular
    for (let i = 1; i < SEGMENTS; i++) {

        const s = segments[i];

        // Yer çekimi
        s.vy += 0.25;

        // Hareket
        s.x += s.vx;
        s.y += s.vy;

        // Sürtünme
        s.vx *= 0.94;
        s.vy *= 0.94;

    }

    // Segment uzunluklarını koru
    for (let k = 0; k < 8; k++) {

        for (let i = 1; i < SEGMENTS; i++) {

            const a = segments[i - 1];
            const b = segments[i];

            let dx = b.x - a.x;
            let dy = b.y - a.y;

            let dist = Math.hypot(dx, dy);

            if (dist === 0) continue;

            const diff = (dist - LENGTH) / dist;

            const ox = dx * diff * 0.5;
            const oy = dy * diff * 0.5;

            // İlk segmenti sabit tut
            if (i !== 1) {

                a.x += ox;
                a.y += oy;

            }

            b.x -= ox;
            b.y -= oy;

        }

    }

}
// ===============================
// TENNIS BIRD FİZİĞİ
// ===============================
// ===============================
// MERMİLER
// ===============================

function updateBullets() {

    for (let i = bullets.length - 1; i >= 0; i--) {

        const b = bullets[i];

        b.x += b.vx;
        b.y += b.vy;

        const dx = ball.x - b.x;
        const dy = ball.y - b.y;

        if (Math.hypot(dx, dy) < ball.r) {

            const d = Math.max(1, Math.hypot(dx, dy));

            ball.vx += (dx / d) * 6;
            ball.vy += (dy / d) * 6;
            
for (let j = 0; j < 8; j++) {

    bloodParticles.push({

        x: ball.x,
        y: ball.y,

        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,

        life: 40

    });

}

            bullets.splice(i, 1);
            continue;
        }

        if (
            b.x < -50 ||
            b.x > canvas.width + 50 ||
            b.y < -50 ||
            b.y > canvas.height + 50
        ) {
            bullets.splice(i, 1);
        }

    }

}
function updateBall() {

    const tip = segments[SEGMENTS - 1];

    let dx = ball.x - tip.x;
    let dy = ball.y - tip.y;

    let dist = Math.hypot(dx, dy);

    // Kırbaç çarptı mı?
    if (dist < ball.r) {

        if (dist === 0) dist = 0.001;

        const nx = dx / dist;
        const ny = dy / dist;

        // Kırbacın hızını hesapla
        const whipSpeed = Math.hypot(
            tip.vx || (tip.x - (tip.lastX ?? tip.x)),
            tip.vy || (tip.y - (tip.lastY ?? tip.y))
        );

        // Tennis Bird'ü savur
        ball.vx += nx * (10 + whipSpeed * 0.8);
        ball.vy += ny * (10 + whipSpeed * 0.8);

        // Konuşma yazısı
        hitTexts.push({
            text: phrases[Math.floor(Math.random() * phrases.length)],
            x: ball.x,
            y: ball.y - ball.r,
            alpha: 1,
            vy: -1.5
        });

        // ===== Yıldız Sistemi =====
        if (whipSpeed > 25) {
            starLevel = 5;
        } else if (whipSpeed > 18) {
            starLevel = 4;
        } else {
            starLevel = 3;
        }

        starTimer = 120;
    }

    // Yer çekimi
    ball.vy += 0.35;

    ball.x += ball.vx;
    ball.y += ball.vy;

    ball.vx *= 0.995;
    ball.vy *= 0.995;

    // Zemin
    if (ball.y + ball.r > canvas.height - 40) {
        ball.y = canvas.height - 40 - ball.r;
        ball.vy *= -0.75;
    }

    // Duvarlar
    if (ball.x - ball.r < 0) {
        ball.x = ball.r;
        ball.vx *= -0.8;
    }

    if (ball.x + ball.r > canvas.width) {
        ball.x = canvas.width - ball.r;
        ball.vx *= -0.8;
    }

    // Konuşma yazıları
    for (let i = hitTexts.length - 1; i >= 0; i--) {

        hitTexts[i].y += hitTexts[i].vy;
        hitTexts[i].alpha -= 0.02;

        if (hitTexts[i].alpha <= 0) {
            hitTexts.splice(i, 1);
        }

    }

    // Yıldızlar zamanla düşsün
    if (starTimer > 0) {

        starTimer--;

    } else {

        if (Math.random() < 0.02) {
            starLevel = Math.floor(Math.random() * 3) + 1;
        }

    }

    // Bir sonraki kare için uç segment konumu
    tip.lastX = tip.x;
    tip.lastY = tip.y;

}
// ===============================
// ÇİZİM
// ===============================

function draw() {

    // ===============================
    // GÖKYÜZÜ
    // ===============================

// ===============================
// DİNAMİK GÖKYÜZÜ
// ===============================

const sky = ctx.createLinearGradient(
    0,
    0,
    0,
    canvas.height
);

let topColor;
let bottomColor;

// Sabah
if (dayTime < 0.25) {

    topColor = "#6EC6FF";
    bottomColor = "#DDF6FF";

}
// Gün batımı
else if (dayTime < 0.5) {

    topColor = "#FF7E47";
    bottomColor = "#FFD36E";

}
// Gece
else if (dayTime < 0.75) {

    topColor = "#07152F";
    bottomColor = "#162A55";

}
// Gün doğumu
else {

    topColor = "#FFB86C";
    bottomColor = "#A6E3FF";

}

sky.addColorStop(0, topColor);
sky.addColorStop(1, bottomColor);

ctx.fillStyle = sky;
ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
);
    sky.addColorStop(0, "#7ecbff");
    sky.addColorStop(1, "#d9f4ff");

    ctx.fillStyle = sky;
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

      // ===============================
// GÜNEŞ / AY
// ===============================

const angle = dayTime * Math.PI * 2 - Math.PI / 2;

const skyRadius = canvas.width * 0.45;

const sunX = canvas.width / 2 + Math.cos(angle) * skyRadius;
const sunY = canvas.height * 0.8 + Math.sin(angle) * skyRadius;

const moonX = canvas.width / 2 + Math.cos(angle + Math.PI) * skyRadius;
const moonY = canvas.height * 0.8 + Math.sin(angle + Math.PI) * skyRadius;


// Güneş
ctx.beginPath();
ctx.arc(sunX, sunY, 35, 0, Math.PI * 2);
ctx.fillStyle = "#FFD84D";
ctx.fill();


// Güneş parlaması
ctx.beginPath();
ctx.arc(sunX, sunY, 55, 0, Math.PI * 2);
ctx.fillStyle = "rgba(255,220,100,0.25)";
ctx.fill();


// Ay
ctx.beginPath();
ctx.arc(moonX, moonY, 28, 0, Math.PI * 2);
ctx.fillStyle = "#E6E6E6";
ctx.fill();

// ===============================
// BULUTLAR
// ===============================

ctx.fillStyle = "rgba(255,255,255,0.9)";

for (const cloud of clouds) {

    ctx.beginPath();

    ctx.arc(cloud.x, cloud.y, cloud.size * 0.35, 0, Math.PI * 2);
    ctx.arc(cloud.x + cloud.size * 0.35, cloud.y - 10, cloud.size * 0.3, 0, Math.PI * 2);
    ctx.arc(cloud.x + cloud.size * 0.7, cloud.y, cloud.size * 0.35, 0, Math.PI * 2);

    ctx.fill();
    

}
    // ===============================
    // UZAK DAĞLAR
    // ===============================

    ctx.fillStyle = "#6e8594";

    ctx.beginPath();

    ctx.moveTo(0, canvas.height);

    for (let x = 0; x <= canvas.width; x += 140) {

        const h =
            180 +
            Math.sin(x * 0.01) * 50;

        ctx.lineTo(
            x,
            canvas.height - h
        );

    }

    ctx.lineTo(canvas.width, canvas.height);
    ctx.closePath();
    ctx.fill();

    // ===============================
    // YAKIN DAĞLAR
    // ===============================

    ctx.fillStyle = "#4f6573";

    ctx.beginPath();

    ctx.moveTo(0, canvas.height);

    for (let x = 0; x <= canvas.width; x += 100) {

        const h =
            120 +
            Math.sin(x * 0.02) * 40;

        ctx.lineTo(
            x,
            canvas.height - h
        );

    }

    ctx.lineTo(canvas.width, canvas.height);
    ctx.closePath();
    ctx.fill();

    // ===============================
    // ÇİMLİK
    // ===============================

    ctx.fillStyle = "#43a047";

    ctx.fillRect(
        0,
        canvas.height - 40,
        canvas.width,
        40
    );

    // ===============================
    // BİLGİLENDİRME
    // ===============================

    ctx.textAlign = "center";

    ctx.fillStyle = "#ffffff";

    ctx.font = "bold 18px Arial";

    ctx.fillText(
        "Bu oyun sadece stres/eğlence oyunudur, ciddiye almayın lütfen!",
        canvas.width / 2,
        30
    );

    ctx.font = "15px Arial";

    ctx.fillText(
        "Oyun Sahibi: ErenStudio   |   Yapılan Yazılım: VS CODE",
        canvas.width / 2,
        55
    );

    // ===============================
// AKTİF SİLAH
// ===============================

ctx.font = "bold 18px Arial";
ctx.textAlign = "left";
ctx.fillStyle = "white";

ctx.fillText(
    "Silah: " + (weapon === "whip" ? "Kırbaç" : "Tabanca"),
    20,
    90
);

// ===============================
// TABANCA PNG
// ===============================

if (weapon === "gun") {

    const gunX = 80;
    const gunY = canvas.height - 80;

    const angle = Math.atan2(
        mouse.y - gunY,
        mouse.x - gunX
    );

    ctx.save();

    ctx.translate(gunX, gunY);
    ctx.rotate(angle);

    ctx.drawImage(
        gunImg,
        -50,
        -35,
        100,
        70
    );

    ctx.restore();

}
        // ===============================
    // KIRBAÇ
    // ===============================

if (weapon === "whip") {

    ctx.strokeStyle = "#8b5a2b";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(segments[0].x, segments[0].y);

    for (let i = 1; i < SEGMENTS; i++) {
        ctx.lineTo(segments[i].x, segments[i].y);
    }

    ctx.stroke();

}

    // ===============================
    // TENNIS BIRD YILDIZLARI
    // ===============================

    ctx.font = "24px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFD700";

    let stars = "";

    for (let i = 0; i < starLevel; i++) {
        stars += "⭐";
    }

    ctx.fillText(
        stars,
        ball.x,
        ball.y - ball.r - 18
    );

    // ===============================
    // TENNIS BIRD (YUVARLAK RESİM)
    // ===============================

    if (enemyImg.complete && enemyImg.naturalWidth > 0) {

        ctx.save();

        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        ctx.drawImage(
            enemyImg,
            ball.x - ball.r,
            ball.y - ball.r,
            ball.r * 2,
            ball.r * 2
        );

        ctx.restore();

        // Beyaz çerçeve
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "white";
        ctx.stroke();

    } else {

        ctx.fillStyle = "red";
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.fill();

    }

    // ===============================
    // TENNIS BIRD İSMİ
    // ===============================

    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.lineWidth = 4;

    ctx.strokeStyle = "black";
    ctx.fillStyle = "white";

    ctx.strokeText(
        "Tennis Bird",
        ball.x,
        ball.y + ball.r + 28
    );

    ctx.fillText(
        "Tennis Bird",
        ball.x,
        ball.y + ball.r + 28
    );

    // ===============================
// PARÇACIKLAR
// ===============================

ctx.fillStyle = "red";

for (const p of bloodParticles) {

    ctx.beginPath();

    ctx.arc(
        p.x,
        p.y,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();

}
        // ===============================
    // KONUŞMA YAZILARI
    // ===============================

    ctx.font = "bold 22px Arial";
    ctx.textAlign = "center";

    for (const t of hitTexts) {

        ctx.globalAlpha = t.alpha;

        ctx.lineWidth = 4;
        ctx.strokeStyle = "black";
        ctx.fillStyle = "white";

        ctx.strokeText(
            t.text,
            t.x,
            t.y
        );

        ctx.fillText(
            t.text,
            t.x,
            t.y
        );

    }

    ctx.globalAlpha = 1;

} // draw() bitti

// ===============================
// OYUN DÖNGÜSÜ
// ===============================

function loop() {

    updateDayNight(); // 🌅 Gün/geceyi güncelle

    updateWhip();
    updateBullets();
    function updateParticles() {

    for (let i = bloodParticles.length - 1; i >= 0; i--) {

        const p = bloodParticles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.15;

        p.life--;

        if (p.life <= 0) {
            bloodParticles.splice(i, 1);
        }

    }

}
    updateBall();
    updateParticles();
    draw();

    requestAnimationFrame(loop);

}

loop();