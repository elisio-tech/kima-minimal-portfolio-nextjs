import Link from "next/link";
import React from "react";

export default function Hero() {
  return (
    <div  id="home" className="mx-4 mt-24 border-b border-zinc-100 pb-14">
      <div className="flex gap-x-4 ">
        <div className="w-13 h-13 cursor-pointer bg-gray-100 rounded-sm" />
        <div className="">
          <h1 className="text-xl">Elisio Augusto</h1>
          <p className="text-sm text-gray-500">Frontend Developer</p>
        </div>
      </div>

      <div>
        <p className="max-w-sm mt-8 text-md text-black mb-8">
          I am a Frontend Developer —
          <span className="text-gray-500">
            Crafting modern websites and intuitive interfaces
          </span>
          — focused on perfomances, usability, and strong visual experience.
        </p>

        <div className="flex items-center gap-x-2 mb-10">
          <div className="w-1.5 h-1.5 rounded-full bg-green-300"/>
          <span className="text-xs text-gray-600">Available for work.</span>
        </div>

        <Link href="#footer" className=" bg-black font-medium text-white text-sm py-2.5 px-4 rounded-[7rem]">Get in touch</Link>
      </div>
    </div>
  );
}
