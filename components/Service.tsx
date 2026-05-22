import { services } from "@/data/data";
import React from "react";

export default function Service() {
  return (
    <div className="mx-4 mt-18 border-b border-zinc-300 pb-18">
      <div >
        <h1 className="mb-6">Services.</h1>
        <div className="text-sm">
          {services.map((service, i) => (
            <div key={i}>
              <div className="flex gap-x-2 mb-2">
                <span>{i + 1}.</span>
                <h1 className="text-md font-medium">{service.title}</h1>
              </div>
              <ul className="mb-4">
                {service.items.map((item) => (
                  <div key={item} className=" flex items-center gap-x-2 ml-6">
                    <div className="w-1 h-1 bg-zinc-500 rounded-full" />
                    <li className="text-zinc-600 text-sm">{item}</li>
                  </div>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
