const guessedSquares = document.querySelectorAll(".letter");
export const writeTheLetter = (array, letter) => {
  if (array.length === 0) return;
  array.forEach((index) => {
      if(!guessedSquares[index])return
    guessedSquares[index].textContent = letter;
  });
};
