import { renderPoints } from "./renderPoints.js";
const dom = {
  startButton: document.getElementById("startButton"),
  hint: document.getElementById("hintContainer"),
  rounds: document.getElementById("round"),
};
export const renderStartGame = (obj) => {
  dom.startButton.classList.add("hidden");
  dom.rounds.textContent = `Раунд ${obj.rounds + 1}`;
  dom.hint.textContent = `${obj.hint}`;
  dom.hint.classList.remove("hidden");
  renderPoints(obj.points);
};

export const renderNextWord = (currentHint, currentIndexRounds) => {
  dom.rounds.textContent = `Раунд ${currentIndexRounds + 1}`;
  dom.hint.textContent = `${currentHint}`;

  const letters = document.querySelectorAll(".keyboard_letter");
  [...letters].forEach((letter) => {
    letter.classList.remove("gray_letters");
    letter.classList.remove("green_letters");
  });
  const hearts = document.querySelectorAll(".heart_icon");
  hearts.forEach((heart) => {
    heart.classList.remove("gray_heart");
  });
  const letterSquares = document.querySelectorAll(".letter");
  letterSquares.forEach((letterSquare) => {
    letterSquare.textContent = "";
  });
  letters.forEach((letter) => (letter.disabled = false));
};
