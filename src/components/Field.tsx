// components/Fields.tsx
import { Component } from "react";
import { Field } from "../types";

interface FieldsProps {
  fields: Field[];
  onClick: (index: number) => void;
  winCombo: number[] | null;
}

export class Fields extends Component<FieldsProps> {
  render() {
    const { fields, onClick, winCombo } = this.props;

    return (
      <div className="grid grid-cols-3 gap-[5px]">
        {fields.map((field, index) => {
          const isWinCell = winCombo?.includes(index);

          return (
            <div
              key={index}
              onClick={() => onClick(index)}
              className={`
                w-[100px] h-[100px]
                border-2 border-gray-300
                flex items-center justify-center
                text-[2.5rem] font-bold cursor-pointer
                transition-all duration-200
                hover:bg-gray-200 hover:scale-105
                ${isWinCell ? "bg-green-300" : "bg-white"}
              `}
            >
              {field}
            </div>
          );
        })}
      </div>
    );
  }
}
