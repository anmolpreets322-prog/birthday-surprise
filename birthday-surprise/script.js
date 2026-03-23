function startApp() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
}

function blowCandles() {
  alert("Make a wish 💖 Candles blown!");
}

function showLetter() {
  document.getElementById("letter").classList.toggle("hidden");
}

function showPlan() {
  document.getElementById("plan").classList.toggle("hidden");
}

function playMusic() {
  document.getElementById("music").play();
}