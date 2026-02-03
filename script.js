document.addEventListener("DOMContentLoaded", function () {

  /* ── Config ── */
  const BIRTH_DATE = new Date(2009, 0, 19);

  const NICKNAMES = [
    "Nawfa", "Napuu", "Kuchu puchu", "Cute Babu",
    "Bou", "Chunapakhi", "Pori", "Mishti", "Lokkhi bou",
    "Baby", "Sonada", "Jaanu", "Moynapakhi", "Chummeshwari", "Koizzada"
  ];

  /* ── DOM Elements ── */
  const nicknameEl  = document.getElementById("nickname");
  const greetingEl  = document.getElementById("greeting");
  const countdownEl = document.getElementById("countdown");
  const livedEl     = document.getElementById("lived");
  const messageEl   = document.getElementById("message");

  /* ── Helpers ── */
  function isTodayBirthday() {
    const now = new Date();
    return now.getDate() === BIRTH_DATE.getDate() && now.getMonth() === BIRTH_DATE.getMonth();
  }

  function getNextBirthday() {
    const now  = new Date();
    const next = new Date(now.getFullYear(), BIRTH_DATE.getMonth(), BIRTH_DATE.getDate());
    if (now > next) next.setFullYear(now.getFullYear() + 1);
    return next;
  }

  /* ── Nickname Rotator ── */
  function updateNickname() {
    nicknameEl.textContent = NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)] + " 💕";
  }
  updateNickname();
  setInterval(updateNickname, 7800);

  /* ── Lived-Time Counter ── */
  function updateLivedTime() {
    const diffMs = new Date() - BIRTH_DATE;
    if (diffMs < 0) { livedEl.textContent = "Time calculation error"; return; }

    const totalSec = Math.floor(diffMs / 1000);
    const years   = Math.floor(totalSec / (365.25 * 24 * 3600));
    const remain  = totalSec % (365.25 * 24 * 3600);
    const days    = Math.floor(remain / (24 * 3600));
    const hours   = Math.floor((remain % (24 * 3600)) / 3600);
    const minutes = Math.floor((remain % 3600) / 60);
    const seconds = remain % 60;

    livedEl.innerHTML =
      `You've been breathing for approximately <strong>${years} years, ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds</strong><br>` +
      `Alhamdulillah for every single moment — it means the world to me, ${NICKNAMES[1]} 💖`;
  }
  updateLivedTime();
  setInterval(updateLivedTime, 1000);

  /* ── Birthday or Countdown ── */
  if (isTodayBirthday()) {
    // --- BIRTHDAY MODE ---
    document.body.classList.add("birthday");
    greetingEl.textContent = "HAPPY BIRTHDAY";
    countdownEl.style.display = "none";
    messageEl.innerHTML =
      `Aijgo tmr jonmodin, amr sobchaite priyo manush!<br>` +
      `Tumi amar dyaha sobchaite sundori ar ekoi loge valo maiya o<br><br>` +
      `May Allah bless you with endless happiness, health &amp; success — I love you ekkale morar aag porjunto 😘`;
    startConfetti();

  } else {
    // --- COUNTDOWN MODE ---
    function updateCountdown() {
      const daysLeft = Math.ceil((getNextBirthday() - new Date()) / (1000 * 60 * 60 * 24));
      countdownEl.innerHTML = `Tmr agami jonmodiner <strong>${daysLeft}</strong> din baki, ${NICKNAMES[0]}!`;
    }
    updateCountdown();
    setInterval(updateCountdown, 3600000);
  }

  /* ── Confetti ── */
  function startConfetti() {
    const canvas = document.createElement("canvas");
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.cssText = "position:fixed;inset:0;pointer-events:none;";
    document.getElementById("confetti").appendChild(canvas);

    const ctx    = canvas.getContext("2d");
    const colors = ["#ff6bcb","#ffd166","#9d4edd","#ff8fab","#5b21b6","#00d4ff","#ff4757"];
    const pieces = Array.from({ length: 220 }, () => ({
      x:         Math.random() * canvas.width,
      y:         Math.random() * canvas.height - canvas.height,
      r:         Math.random() * 7 + 3,
      d:         Math.random() * 200 + 50,
      color:     colors[Math.floor(Math.random() * colors.length)],
      tilt:      0,
      tiltAngle: Math.random() * Math.PI * 2
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.tiltAngle += 0.08;
        p.y   += (Math.cos(p.d * 0.017) + 3 + p.r / 2) / 2;
        p.tilt = Math.sin(p.tiltAngle) * 15;
        if (p.y > canvas.height + 50) p.y = -50;

        ctx.beginPath();
        ctx.lineWidth   = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r / 3, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
        ctx.stroke();
      });
      requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener("resize", () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

});
