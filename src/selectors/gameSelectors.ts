import { RootState } from "../store";

export const selectFields = (state: RootState) => state.game.fields;
export const selectCurrentPlayer = (state: RootState) => state.game.currentPlayer;
export const selectWinCombo = (state: RootState) => state.game.winCombo;
export const selectDraw = (state: RootState) => state.game.draw;
