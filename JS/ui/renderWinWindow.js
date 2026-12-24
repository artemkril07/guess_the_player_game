export const showWinModal = () => {
  const winModal = document.querySelector(".backdrop-win");
  window.setTimeout(() => {
    winModal.classList.remove("visually-hidden");
  }, 700);
};
export const closeWinModal = () => {
  const winModal = document.querySelector(".backdrop-win");
  winModal.classList.add("visually-hidden");
};
