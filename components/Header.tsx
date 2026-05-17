"use client";

import React, { useState } from "react";

export default function Header() {
  const navItems = ["About", "Work"];
  const [active, setActive] = useState("About");

  return (
    <header className="flex justify-center pt-4 text-black font-medium">
      <nav className="flex items-center gap-2 rounded-full bg-zinc-100  text-sm py-0.5 px-0.5">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setActive(item)}
            className={`transition-opacity hover:opacity-70 px-4.5  py-1.5 ${
              active === item ? "bg-white rounded-2xl" : "text-gray-500"
            }`}
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}