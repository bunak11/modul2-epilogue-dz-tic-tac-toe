import { WIN_PATTERNS } from "../constans/winPatterns";
import { Field, Player } from "../types";

export const checkWin = (fields: Field[], player: Player) => {
  return (
    WIN_PATTERNS.find((combo) =>
      combo.every((cIndex) => fields[cIndex] === player)
    ) || null
  );
};

export const checkDraw = (fields: Field[]): boolean =>
  fields.every((f) => !!f);
