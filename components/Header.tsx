import React from "react";

export default function Header() {
  return (
    <header className="py-8">
      <div className="mb-8 flex items-center gap-x-2">
        <div className="bg-gray-300 w-14 h-14 rounded-sm" />
        <div>
          <h1 className="text-xl font-medium">Kima Davidson</h1>
          <p className="text-xs text-gray-600">Digital Designer</p>
        </div>
      </div>

      <div>
        <div className="max-w-xl mb-8 font-medium text-xl text-gray-800">
          I design digital experiences —
          <span className="text-gray-500 mx-1">
            from modern websites and visual identities and graphic design
          </span>
          — focused on clarity, usability, and strong visual storytelling.
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-x-1 mb-12">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
          Available for work.
        </div>
        <a
          href="#contact"
          className="rounded-4xl text-sm font-bold text-gray-200 bg-gray-900 px-4 py-3"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}
