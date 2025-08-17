const questions = [
  {
    q: "Pertanyaan mudah: 2 + 2 = ?",
    options: ["3", "4", "5"],
    correct: "4",
    n: "Di dinding tertulis angka samar... kamu mencoba menjawab."
  },
  {
    q: "Aku selalu mengikuti, meski tanpa suara. Apakah aku?",
    options: ["Bayangan", "Angin", "Cermin"],
    correct: "Bayangan",
    n: "Cahaya remang membuat sesuatu terus mengikuti langkahmu..."
  }
];

let current = 0;
const qEl = document.getElementById("question");
const narrEl = document.getElementById("narration");
const optionsEl = document.getElementById("options");
const progress = document.getElementById("progress");
const jumpscareEl = document.getElementById("jumpscare");
const bgMusic = document.getElementById("bg-music");

function loadQuestion() {
  const q = questions[current];
  qEl.textContent = q.q;
  narrEl.textContent = q.n;
  optionsEl.innerHTML = "";
  progress.style.width = ((current / questions.length) * 100) + "%";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt, q.correct);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  // selalu muncul jumpscare, benar atau salah
  showJumpscare();

  if (selected === correct) {
    current++;
    if (current < questions.length) {
      setTimeout(() => {
        loadQuestion();
      }, 2000);
    } else {
      setTimeout(() => {
        narrEl.textContent = "Kamu berhasil... atau mungkin hanya mimpi?";
        qEl.textContent = "✨ Selesai ✨";
        optionsEl.innerHTML = "";
        progress.style.width = "100%";
      }, 2000);
    }
  } else {
    narrEl.textContent = "Jawabanmu salah... suasana makin mencekam.";
  }
}

function showJumpscare() {
  jumpscareEl.innerHTML = '<img src="horor.png">';
  jumpscareEl.style.display = "flex";
  setTimeout(() => {
    jumpscareEl.style.display = "none";
  }, 1500);
}

window.onload = () => {
  bgMusic.play();
  loadQuestion();
};
