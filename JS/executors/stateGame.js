import { GAME_STATUS } from "../constants.js";

let gameState;

export const createGameState = (dataObj) => {
  const copyData = structuredClone(dataObj);
  const myShuffledData = copyData.map((round) => shuffleRounds(round));

  gameState = {
    status: GAME_STATUS.ACTIVE,
    rounds: 1,
    points: 0,
    currentIndexRounds: 0,
    currentIndexWords: 0,
    data: myShuffledData,
  };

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

export const getLetter = (letter) => {
  getCurrentPlayer();
  return gameState?.status !== "active" ? undefined : letter;
};

export const getCurrentPlayer = () => {
  if (!gameState) return null;
  const player =
    gameState.data[gameState.currentIndexRounds]?.[gameState.currentIndexWords];
  if (!player) return null;
  const currentPlayer = {
    currentName: player.name,
    currentHint: player.clue,
  };
  return currentPlayer;
};

export const checkTheLetter = (letter) => {
  const player = getCurrentPlayer();
  const name = player?.currentName;
  if (!name) return [];
  const indexOfLetters = [];
  for (let i = 0; i < name.length; i++) {
    if (name[i] === letter) {
      indexOfLetters.push(i);
    }
  }
  return indexOfLetters;
};
