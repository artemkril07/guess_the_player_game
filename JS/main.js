import { createKeyboard, colorTheLetter } from "./keyboard.js";
import { closeRulesWindow } from "./ui/rules.js";
import { writeTheLetter } from "./ui/writetheLetter.js";
import { colorHearts } from "./ui/hearts.js";

import {
  createGameState,
  createHud,
  checkTheLetter,
  isActive,
  decreaseHearts,
} from "./executors/stateGame.js";
import { renderStartGame } from "./executors/startGameExecutor.js";

import { roundsData } from "./db.js";

const startBtn = document.querySelector(".start_btn");
const keyboard = document.querySelector(".section_keyboard");

function initApp() {
  closeRulesWindow();
  createKeyboard();

  startBtn.addEventListener("click", () => {
    const objGame = createGameState(roundsData);
    const hud = createHud(objGame);
    renderStartGame(hud);
  });
}
initApp();

keyboard?.addEventListener("click", (e) => {
  if (!isActive()) return;
  const btnLetter = e.target.closest(".keyboard_letter");
  if (!btnLetter) return;
  const letter = e.target.dataset.value;
  if (!letter) return;
  const indexLetters = checkTheLetter(letter);
  writeTheLetter(indexLetters, letter);
  colorTheLetter(btnLetter, indexLetters.length > 0);
  if (indexLetters.length === 0) {
    const leftHearts = decreaseHearts();
    colorHearts(leftHearts);
    if (leftHearts <= 0) {
      alert("you ve lost");
    }
  }
  btnLetter.disabled = true;
});
