import { defaultFields } from "../constans";
import { Field, Player } from "../types";
import { checkWin, checkDraw } from "../actions/gameCheck";
import { MAKE_MOVE, RESET, GameAction } from "../actions/gameTypes";

export interface GameState {
  fields: Field[];
  currentPlayer: Player;
  winCombo: number[] | null;
  draw: boolean;
}

const initialState: GameState = {
  fields: defaultFields,
  currentPlayer: "X",
  winCombo: null,
  draw: false,
};

export const gameReducer = (
  state: GameState = initialState,
  action: GameAction
): GameState => {
  switch (action.type) {
    case MAKE_MOVE: {
      const index = action.payload.index;

      if (state.fields[index] || state.winCombo || state.draw) return state;

      const newFields = [...state.fields];
      newFields[index] = state.currentPlayer;

      const winCombo = checkWin(newFields, state.currentPlayer);
      if (winCombo) {
        return { ...state, fields: newFields, winCombo };
      }

      if (checkDraw(newFields)) {
        return { ...state, fields: newFields, draw: true };
      }

      return {
        ...state,
        fields: newFields,
        currentPlayer: state.currentPlayer === "X" ? "O" : "X",
      };
    }

    case RESET:
      return initialState;

    default:
      return state;
  }
};
