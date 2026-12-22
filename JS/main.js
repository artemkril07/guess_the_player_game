import { createKeyboard } from "./keyboard.js";
import { closeRulesWindow } from "./ui/rules.js";
import { writeTheLetter } from "./ui/writetheLetter.js";

import { createGameState, createHud, getLetter, checkTheLetter } from "./executors/stateGame.js";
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

keyboard?.addEventListener("click", (e)=>{
  const letter = e.target.dataset.value;
  if(!letter) return;
  getLetter(letter);
  const indexLetters = checkTheLetter(letter);
  writeTheLetter(indexLetters, letter)
})
