import { stacks } from "@/data/data";
import React from "react";

export default function Stack() {
  return (
    <div className="mx-4 mt-18 ">
      <div className="border-b border-zinc-300 pb-20">
        <h1>Stack.</h1>
        <div className="flex flex-col gap-6 mt-8">
          {stacks.map((item) => (
            <div key={item.name} className="flex items-center">
              <img src={item.icon} alt={item.icon} width={40} height={40} />
              <div className="ml-2">
                <h1 className="text-sm">{item.name}</h1>
                <p className="text-xs text-zinc-500">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
