const pointsScore = document.getElementById("points");
export const renderPoints = (points) => {
  if (!pointsScore) return;
  pointsScore.textContent = `Очки: ${points}`;
};