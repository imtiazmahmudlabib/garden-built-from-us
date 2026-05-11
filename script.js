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

function openFlower(index) {
  document.getElementById("text").innerText = messages[index];
  document.getElementById("popup").classList.add("show");
}

function closePopup() {
  document.getElementById("popup").classList.remove("show");
}

/* 🌸 soft petals */
function createPetal() {
  const p = document.createElement("div");
  p.classList.add("petal");
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = (4 + Math.random() * 4) + "s";
  document.body.appendChild(p);

  setTimeout(() => p.remove(), 8000);
}

setInterval(createPetal, 800);

function enterGarden() {
  document.getElementById("entryScreen").style.opacity = "0";

  const wind = document.getElementById("windSound");
  if (wind) wind.play().catch(() => {});

  setTimeout(() => {
    document.getElementById("entryScreen").style.display = "none";
  }, 800);
}

const finalMessage = [
  "No matter how many lifetimes pass…",
  "",
  "I will still find my way back to you.",
  "",
  "This is not just a memory.",
  "It is where I exist softly — because of you."
];


function showFinalMessage() {
  document.getElementById("popup").classList.add("show");

  const textEl = document.getElementById("text");
  textEl.innerHTML = "";

  let i = 0;
  let line = 0;

  function typeLine() {
    if (line >= finalMessage.length) return;

    let current = finalMessage[line];
    let charIndex = 0;

    function typeChar() {
      if (charIndex < current.length) {
        textEl.innerHTML += current.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 35);
      } else {
        textEl.innerHTML += "<br/>";
        line++;
        setTimeout(typeLine, 500); // pause between lines
      }
    }

    typeChar();
  }

  typeLine();
}

function openFlower(index) {
  if (index === 7) {
    showFinalMessage();
    return;
  }

  document.getElementById("text").innerText = messages[index];
  document.getElementById("popup").classList.add("show");
}


window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 1200);
});