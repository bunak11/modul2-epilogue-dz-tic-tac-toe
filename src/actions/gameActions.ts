import { MAKE_MOVE, RESET, MakeMoveAction, ResetAction } from "./gameTypes";

export const makeMove = (index: number): MakeMoveAction => ({
  type: MAKE_MOVE,
  payload: { index },
});

export const resetGame = (): ResetAction => ({
  type: RESET,
});
