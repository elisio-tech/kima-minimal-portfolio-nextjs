import { links } from "@/data/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer id="footer" className=" text-black mx-4 mt-18 border-b border-gray-100 pb-14">
      <h1 className="mb-4">Reach out.</h1>
      <p className="text-sm text-gray-500 mb-6">
        Let’s work together to bring your ideas to life.
      </p>

      <div className="text-sm">
        <h1 className="cursor-pointer underline">{links.email}</h1>
        <h2 className="pt-2 cursor-pointer underline">{links.phone}</h2>
        <div className="flex gap-x-4 pt-4  underline border-b border-gray-100 pb-14">
          {links.social.map((social) => (
            <Link className="cursor-pointer" key={social.name} href={social.link}>
              {social.name}
            </Link>
          ))}
        </div>

        <div className="flex justify-between mt-4 text-xs text-gray-600">
          <div className="flex flex-col gap-2">
            <p>Designed in Framer By Thaer</p>
            <span>© 2025 All rights reserved</span>
          </div>

          <Link href="#home" className="w-7 h-7 rounded-full cursor-pointer bg-zinc-300 grid place-content-center">
            <Image  width={18} height={18} alt="arrow" src={"icons/arrow-up.svg"}/>
          </Link>
        </div>
      </div>
    </footer>
  );
}
