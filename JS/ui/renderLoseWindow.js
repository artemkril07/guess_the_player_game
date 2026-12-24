export const showLostModal = () => {
  const loseModal = document.querySelector(".backdrop-lose");
  window.setTimeout(() => {
    loseModal.classList.remove("visually-hidden");
  }, 700);
};

export const closeLostModal = () => {
  const loseModal = document.querySelector(".backdrop-lose");
  loseModal.classList.add("visually-hidden");
};
