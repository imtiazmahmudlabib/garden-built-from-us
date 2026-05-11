const messages = [
  "You met me when life hurt… and stayed.",
  "You became my everyday without trying.",
  "You made silence feel safe.",
  "Even my dreams started carrying you.",
  "We survived what tried to separate us.",
  "You stayed through my worst versions.",
  "My future started including you automatically.",
  "No matter what happens… I choose you."
];

const finalMessage = [
  "No matter how many lifetimes pass…",
  "",
  "I will still find my way back to you.",
  "",
  "This is not just a memory.",
  "It is where I exist softly — because of you."
];

/* 🎬 ENTER EXPERIENCE */
function enter() {
  document.getElementById("intro").style.transition = "2s ease";
  document.getElementById("intro").style.opacity = "0";

  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
    document.getElementById("app").classList.remove("hidden");

    const audio = document.getElementById("ambient");
    audio.volume = 0.25;
    audio.play().catch(()=>{});
  }, 2000);
}

/* 🌸 FLOWERS */
function openFlower(i) {
  if (i === 7) return showFinal();

  const text = document.getElementById("text");
  const popup = document.getElementById("popup");

  text.innerText = "";

  // STILLNESS PAUSE (elite cinematic pacing)
  popup.classList.add("show");

  setTimeout(() => {
    text.innerText = messages[i];
  }, 400);
}

function closePopup() {
  document.getElementById("popup").classList.remove("show");
}

/* 💙 FINAL */
function showFinal() {
  const el = document.getElementById("text");
  document.getElementById("popup").classList.add("show");

  el.innerHTML = "";
  let line = 0;

  function type() {
    if (line >= finalMessage.length) return;

    let text = finalMessage[line];
    let i = 0;

    function typeChar() {
      if (i < text.length) {
        el.innerHTML += text[i++];
        setTimeout(typeChar, 30);
      } else {
        el.innerHTML += "<br/>";
        line++;
        setTimeout(type, 600); // emotional pause
      }
    }

    typeChar();
  }

  type();
}

/* 🌌 STARFIELD (subtle + elegant) */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array.from({length: 100}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.2
}));

let mx = 0, my = 0;

document.addEventListener("mousemove", e => {
  mx = e.clientX;
  my = e.clientY;
});

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  for (let s of stars) {

    let dx = (mx - canvas.width/2) * 0.0004;
    let dy = (my - canvas.height/2) * 0.0004;

    s.x += dx;
    s.y += dy;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = "white";
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();