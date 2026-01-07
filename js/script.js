// Labels
const playerName1 = document.querySelector(".player-1-name");

const timeLabel = document.querySelector(".time");
const locale = navigator.language;

const currentTime = setInterval(function () {
  const time = new Date();
  timeLabel.textContent = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "numeric",
  }).format(time);
}, 1000);

// Classes
class App {
  constructor(name1, name2) {
    this.name1 = name1;
    this.name2 = name2;
  }
}

class Player extends App {}
