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
              `<div class="keyboard_letters " data-value="${letter.toUpperCase()}">${letter.toUpperCase()}</div>`,
          )
          .join("")} </div>`,
    )
    .join("");
};

// const fillTheLetters = (array, letter) => {
//   array.forEach((item, index) => {
//     if (item === letter) {
//       letters[index].textContent = letter;
//     }
//   });
// };


keyboardSection.addEventListener("click", (e) => {
  
});
