import { GAME_STATUS } from "../constants.js";

let gameState;

export const createGameState = (dataObj) => {
  const copyData = structuredClone(dataObj);
  const myShuffledData = copyData.map((round) => shuffleRounds(round));

  gameState = {
    status: GAME_STATUS.ACTIVE,
    points: 0,
    currentIndexRounds: 0,
    currentIndexWords: 0,
    hearts: 5,
    leftLetters: 0,
    data: myShuffledData,
  };

  return gameState;
};

export const isActive = () => gameState?.status === GAME_STATUS.ACTIVE;
export const isDefeated = () => gameState?.status === GAME_STATUS.LOSE;

export const createHud = (obj) => {
  const hudObj = {
    rounds: obj.currentIndexRounds,
    points: obj.points,
    hint: obj.data[obj.currentIndexRounds][obj.currentIndexWords].clue,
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

export const getCurrentPlayer = () => {
  if (!gameState) return null;
  const player =
    gameState.data[gameState.currentIndexRounds]?.[gameState.currentIndexWords];
  if (!player) return null;
  const currentPlayer = {
    currentName: player.name,
    currentHint: player.clue,
    currentRound: gameState.currentIndexRounds,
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

export const setDefeat = () => {
  gameState.status = GAME_STATUS.LOSE;
};

export const setPause = () => {
  gameState.status = GAME_STATUS.PAUSED;
};

export const setWin = () => {
  gameState.status = GAME_STATUS.WIN;
};

export const decreaseHearts = () => {
  if (gameState.hearts <= 0) return gameState.hearts;
  gameState.hearts -= 1;
  if (gameState.hearts === 0) {
    setDefeat();
  }
  return gameState.hearts;
};

export const addPoints = () => {
  gameState.points += gameState.hearts * 2;
  return gameState.points;
};

export const setLeftLetters = () => {
  const name = getCurrentPlayer()?.currentName;
  if (!name) return;
  gameState.leftLetters = name.length;
};

export const decreaseLetters = (foundCount) => {
  if (foundCount <= 0) return gameState.leftLetters;
  gameState.leftLetters -= foundCount;
  return gameState.leftLetters;
};

export const rewriteTheStats = () => {
  gameState.hearts = 5;
  gameState.status = GAME_STATUS.ACTIVE;
  setLeftLetters();
};

export const advanceGame = () => {
  const lastWordArray = gameState.data[gameState.currentIndexRounds];
  const lastRoundArray = gameState.data;
  if (
    gameState.currentIndexRounds === lastRoundArray.length - 1 &&
    gameState.currentIndexWords === lastWordArray.length - 1
  ) {
    setWin();
    return false;
  } else if (gameState.currentIndexWords === lastWordArray.length - 1) {
    gameState.currentIndexRounds += 1;
    gameState.currentIndexWords = 0;
    return true;
  }
  gameState.currentIndexWords += 1;
  return true;
};

export const resetGame = (obj) => {
  gameState = createGameState(obj);
};
