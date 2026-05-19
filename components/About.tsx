import React from "react";

export default function About() {
  const experience = [
    {
      status: "11+",
      name: "Years of experience",
    },
    {
      status: "60+",
      name: "Clients worldwide",
    },
    {
      status: "70+",
      name: "Projects delivered",
    },
    {
      status: "97%",
      name: "Client satisfaction rate",
    },
  ];
  return (
    <div className="mx-4 mt-18">
      <div className="border-b border-gray-100 pb-14">
        <h1 className="mb-4">About me.</h1>
        <p className="text-gray-400 max-w-sm mb-8">
          I’m Kima Davidson, a digital designer based in New York with over 11
          years of experience crafting thoughtful, visually driven digital
          experiences.
        </p>
        <div className="flex flex-col gap-2">
          {experience.map((item, i) => (
            <div key={i} >
              <div className="flex items-center gap-x-1 text-sm">
                <span>{item.status}</span>
                <div className="w-1 h-1 bg-zinc-400 rounded-full"/>
                <p>{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
