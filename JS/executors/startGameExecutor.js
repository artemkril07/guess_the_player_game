const dom = {
  startButton: document.getElementById("startButton"),
  hint: document.getElementById("hintContainer"),
  rounds: document.getElementById("round"),
  points: document.getElementById("points"),
};
export const renderStartGame = (obj) => {
  dom.startButton.classList.add("hidden");
  dom.rounds.textContent = `Раунд ${obj.rounds}`;
  dom.points.textContent = `Очки ${obj.points}`;
  dom.hint.textContent = `${obj.hint}`;
  dom.hint.classList.remove("hidden");
};
