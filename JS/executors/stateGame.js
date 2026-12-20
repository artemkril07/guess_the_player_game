import { GAME_STATUS } from "../constants.js";

export const createGameState = (dataObj) => {
  const copyData = structuredClone(dataObj);
  const myShuffledData = copyData.map((round) => shuffleRounds(round));
  console.log(myShuffledData);

  let gameState = {
    status: GAME_STATUS.ACTIVE,
    rounds: 1,
    points: 0,
    data: myShuffledData,
  };
  console.log(gameState.data);

  return gameState;
};

export const createHud = (obj) => {
  const hudObj = {
    rounds: obj.rounds,
    points: obj.points,
    hint: obj.data[0][0].clue,
  };
  return hudObj;
};

const shuffleRounds = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};
