// import { splitWords, endGame, isGameOn, winTheRound } from "./main.js";
// import { scorePoints } from "./points.js";

const keyArrays = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["e", "z", "x", "c", "v", "b", "n", "m"],
];

const keyboardSection = document.querySelector(".section_keyboard");

export const createKeyboard = () => {
  keyboardSection.innerHTML = keyArrays
    .map(
      (rows) =>
        `<div class="keyboard_rows"> ${rows
          .map(
            (letter) =>
              `<button class="keyboard_letter" data-value="${letter.toUpperCase()}">${letter.toUpperCase()}</button>`,
          )
          .join("")} </div>`,
    )
    .join("");
};


export const colorTheLetter =(button, isCorrect)=>{
if(!button) return;
isCorrect ? button.classList.add("green_letters") : button.classList.add("gray_letters");
}