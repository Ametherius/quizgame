// Buttons
const question100 = $(".btn-100");
const question200 = $(".btn-200");
const question300 = $(".btn-300");
const question400 = $(".btn-400");
const question500 = $(".btn-500");

// Labels
const player1Name = $(".player-1-name");
const player2Name = $(".player-2-name");
const player1Score = $(".player-1-score");
const player2Score = $(".player-2-score");

const timeLabel = document.querySelector(".time");
const locale = navigator.language;

const currentTime = setInterval(function () {
  const time = new Date();
  timeLabel.textContent = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "numeric",
  }).format(time);
}, 1000);


