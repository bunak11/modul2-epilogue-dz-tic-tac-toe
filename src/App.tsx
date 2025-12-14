import { Component } from "react";
import { connect } from "react-redux";

import { makeMove, resetGame } from "./actions/gameActions";
import {
  selectFields,
  selectCurrentPlayer,
  selectDraw,
  selectWinCombo,
} from "./selectors/gameSelectors";

import { Fields } from "./components/Field";
import { Info } from "./components/Info";
import { RootState } from "./store";
import { Field, Player } from "./types";

/* ---------- типы пропсов ---------- */

interface StateProps {
  fields: Field[];
  currentPlayer: Player;
  draw: boolean;
  winCombo: number[] | null;
}

interface DispatchProps {
  makeMove: (index: number) => void;
  resetGame: () => void;
}

type AppProps = StateProps & DispatchProps;

/* ---------- компонент ---------- */

class App extends Component<AppProps> {
  render() {
    const {
      fields,
      currentPlayer,
      draw,
      winCombo,
      makeMove,
      resetGame,
    } = this.props;

    return (
      <div className="flex flex-col items-center gap-4 mt-8">
        <h1 className="text-3xl font-bold">Tic Tac Toe</h1>

        <Info
          currentPlayer={currentPlayer}
          draw={draw}
          win={!!winCombo}
        />

        <Fields
          fields={fields}
          onClick={makeMove}
          winCombo={winCombo}
        />

        <button
          onClick={resetGame}
          className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Новая игра
        </button>
      </div>
    );
  }
}



const mapStateToProps = (state: RootState): StateProps => ({
  fields: selectFields(state),
  currentPlayer: selectCurrentPlayer(state),
  draw: selectDraw(state),
  winCombo: selectWinCombo(state),
});

const mapDispatchToProps: DispatchProps = {
  makeMove,
  resetGame,
};



export default connect(mapStateToProps, mapDispatchToProps)(App);
