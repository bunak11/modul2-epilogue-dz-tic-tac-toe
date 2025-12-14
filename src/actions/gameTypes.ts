export const MAKE_MOVE = "MAKE_MOVE";
export const RESET = "RESET";

export interface MakeMoveAction {
  type: typeof MAKE_MOVE;
  payload: { index: number };
}

export interface ResetAction {
  type: typeof RESET;
}

export type GameAction = MakeMoveAction | ResetAction;
