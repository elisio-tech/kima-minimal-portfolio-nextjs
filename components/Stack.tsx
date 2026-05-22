import { stacks } from "@/data/data";
import React from "react";

export default function Stack() {
  return (
    <div className="mx-4 mt-14 ">
      <div className="border-b border-gray-300 pb-14">
        <h1>Stack.</h1>
        <div className="flex flex-col gap-6 mt-8">
          {stacks.map(({ img, text, name }) => (
            <div key={name} className="flex items-center">
              <img src={img} alt={name} width={30} height={30} />
              <div className="ml-2">
                <h1 className="text-sm">{name}</h1>
                <p className="text-xs text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
