"use client";
import { navItems } from "@/data/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Sidebar() {
  const [activeItem, setActiveItem] = React.useState<string>("Home");

  return (
    <nav>
      <div>
        <Image src={"/"} width={200} height={200} alt="profile image" />
        <div>
          <h1>Elisio Augusto</h1>
          <span>Frontend Developer</span>
        </div>
      </div>

      <div>
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setActiveItem(item.name)}
          >
            <Image
              src={item.icon && activeItem === item.name ? item.iconActive : item.icon}
              width={24}
              height={24}
              alt={`${item.name} icon`}
            />
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
