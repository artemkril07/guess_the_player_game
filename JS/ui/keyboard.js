import { KEYS_ARRAY } from "../constants.js";

const keyboardSection = document.querySelector(".section_keyboard");

export const createKeyboard = () => {
  keyboardSection.innerHTML = KEYS_ARRAY.map(
    (rows) =>
      `<div class="keyboard_rows"> ${rows
        .map(
          (letter) =>
            `<button class="keyboard_letter" data-value="${letter.toUpperCase()}">${letter.toUpperCase()}</button>`,
        )
        .join("")} </div>`,
  ).join("");
};

export const colorTheLetter = (button, isCorrect) => {
  if (!button) return;
  isCorrect
    ? button.classList.add("green_letters")
    : button.classList.add("gray_letters");
};
