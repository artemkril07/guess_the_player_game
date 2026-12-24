import { createKeyboard, colorTheLetter } from "./ui/keyboard.js";
import { closeRulesWindow, toggleRules } from "./ui/rules.js";
import { writeTheLetter } from "./ui/writetheLetter.js";
import { colorHearts } from "./ui/hearts.js";
import { renderPoints } from "./ui/renderPoints.js";
import { showLostModal, closeLostModal } from "./ui/renderLoseWindow.js";
import { showWinModal, closeWinModal } from "./ui/renderWinWindow.js";
import {
  nextButton,
  showNextButton,
  hideNextButton,
} from "./ui/renderNextButton.js";

import {
  createGameState,
  createHud,
  checkTheLetter,
  getCurrentPlayer,
  isActive,
  decreaseHearts,
  decreaseLetters,
  setLeftLetters,
  addPoints,
  setPause,
  rewriteTheStats,
  advanceGame,
  resetGame,
} from "./executors/stateGame.js";

import { roundsData } from "./db.js";
import { renderNextWord, renderStartGame } from "./ui/renderStartGame.js";

const startBtn = document.querySelector(".start_btn");
const keyboard = document.querySelector(".section_keyboard");
const loseBtn = document.querySelector(".lose-btn");
const winBtn = document.querySelector(".win-btn");
const helpBtn = document.querySelector(".help_button");

function initApp() {
  closeRulesWindow();
  createKeyboard();

  startBtn.addEventListener("click", () => {
    const objGame = createGameState(roundsData);
    const hud = createHud(objGame);
    renderStartGame(hud);
    setLeftLetters();
  });
}
initApp();

const handleClick = (btnLetter, letter) => {
  const indexLetters = checkTheLetter(letter);
  writeTheLetter(indexLetters, letter);
  colorTheLetter(btnLetter, indexLetters.length > 0);

  if (indexLetters.length === 0) {
    const leftHearts = decreaseHearts();
    colorHearts(leftHearts);
    if (leftHearts === 0) {
      showLostModal();
      btnLetter.disabled = true;
      return;
    }
  }
  btnLetter.disabled = true;
  const leftLetters = decreaseLetters(indexLetters.length);
  if (leftLetters <= 0) {
    const scorePoints = addPoints();
    renderPoints(scorePoints);
    setPause();
    showNextButton();
  }
};

keyboard?.addEventListener("click", (e) => {
  if (!isActive()) return;
  const btnLetter = e.target.closest(".keyboard_letter");
  if (!btnLetter) return;
  const letter = btnLetter.dataset.value;
  if (!letter) return;
  handleClick(btnLetter, letter);
});

nextButton?.addEventListener("click", () => {
  const advanceTo = advanceGame();
  if (!advanceTo) {
    showWinModal();
  } else {
    const player = getCurrentPlayer();
    rewriteTheStats();
    renderNextWord(player.currentHint, player.currentRound);
  }
  hideNextButton();
});

function handleRestart(closeModal) {
  resetGame(roundsData);
  closeModal();
  setLeftLetters();
  renderPoints(0);
  const player = getCurrentPlayer();
  renderNextWord(player.currentHint, player.currentRound);
}

loseBtn?.addEventListener("click", () => handleRestart(closeLostModal));
winBtn?.addEventListener("click", () => handleRestart(closeWinModal));


helpBtn?.addEventListener("click", toggleRules)