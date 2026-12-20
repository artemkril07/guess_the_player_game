import { createKeyboard } from "./keyboard.js";
import { closeRulesWindow } from "./ui/rules.js";

import { createGameState, createHud } from "./executors/stateGame.js";
import { renderStartGame } from "./executors/startGameExecutor.js";

import { roundsData } from "./db.js";


const startBtn = document.querySelector(".start_btn");

function initApp() {
  closeRulesWindow();
  createKeyboard();
  
  
  startBtn.addEventListener("click", () => {
    const objGame = createGameState(roundsData);
    console.log(objGame);
    
    const hud = createHud(objGame);  
    renderStartGame(hud);  

  });
}
initApp();
