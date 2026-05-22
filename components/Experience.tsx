"use client";

import { jobs } from "@/data/data";
import React from "react";

export default function Experience() {
  return (
    <section className="mx-4 mt-18 border-b border-zinc-200 pb-18">
      <div>
        <h1 className="mb-4">Experience.</h1>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <article key={i} className="max-w-sm">
              <div className="inline-flex items-center gap-x-2 mb-2">
                <h2 className="text-black text-sm">{job.role}</h2>
                <div className="w-1 h-1 bg-zinc-400 rounded-full" />
                <p className="text-sm text-zinc-600">{job.company}</p>
                <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                <span className="text-sm text-zinc-400">{job.period}</span>
              </div>

              <p className="text-sm text-zinc-600">{job.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
