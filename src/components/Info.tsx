// components/Info.tsx
import { Component } from "react";
import { Player } from "../types";

interface InfoProps {
  currentPlayer: Player;
  draw: boolean;
  win: boolean;
}

export class Info extends Component<InfoProps> {
  render() {
    const { currentPlayer, draw, win } = this.props;

    const status = draw
      ? "Ничья"
      : win
      ? `Выиграл ${currentPlayer}`
      : `Сейчас ходит ${currentPlayer}`;

    return <span className="text-[1.2rem] font-medium">{status}</span>;
  }
}
