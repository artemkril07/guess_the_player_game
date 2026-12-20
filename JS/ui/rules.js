export const closeRulesWindow = () => {
  const modalRulesBtn = document.getElementById("modal_rules");
  const modalRulesContainer = document.querySelector(".backdrop-rules");
  modalRulesBtn.addEventListener("click", () => {
    modalRulesContainer.classList.add("visually-hidden");
  });
};
