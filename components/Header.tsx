"use client";

import React, { useState } from "react";

export default function Header() {
  const navItems = ["About", "Work"];
  const [active, setActive] = useState("About");

  return (
    <header className="fixed top-3 left-1/2 -translate-x-1/2 text-black font-medium">
      <nav className="flex items-center gap-2 rounded-full bg-zinc-200/55 px-0.5 py-0.5 text-sm">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setActive(item)}
            className={`rounded-2xl px-4.5 py-1.5 transition-all hover:opacity-70 ${
              active === item ? "bg-white" : "text-gray-500"
            }`}
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}