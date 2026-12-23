const hearts = document.querySelectorAll(".heart_icon");

export const colorHearts = (leftHearts) => {
  const lostHeart = hearts.length - leftHearts;
  hearts.forEach((heart, index) => {
    heart.classList.toggle("gray_heart", index < lostHeart);
  });
};
