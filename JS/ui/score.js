export const showScore = (rounds, points) => {
  const round = document.getElementById("round");
  const point = document.getElementById("points");
  if(round) round.textContent = `Раунд: ${rounds}`;
  if(point) point.textContent = `Очки: ${points}`;
};
