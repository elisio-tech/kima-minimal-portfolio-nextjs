"use client";

import { jobs } from "@/data/data";
import React from "react";

export default function Experience() {
  return (
    <section className="mx-4 mt-24 border-b border-zinc-200 pb-14">
      <div>
        <h1>Experience</h1>

        <div>
          {jobs.map((job, i) => (
            <article key={i}>
              <div className="inline-flex items-center">
                <h2>{job.role}</h2>
                <div />
                <p>{job.company}</p>
                <div />
                <span>{job.period}</span>
              </div>

              <p>{job.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
