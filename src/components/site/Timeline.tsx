"use client";

import { useState } from "react";
import { JOBS } from "@/lib/site";

const DAYS = 123; // 1 May to 31 August 2026
const MONTHS = [
  { name: "May", at: 0 },
  { name: "June", at: 31 },
  { name: "July", at: 61 },
  { name: "August", at: 92 },
];
const pct = (days: number) => `${(days / DAYS) * 100}%`;

// Desktop: bars drawn to scale, pick one to read it. Phones: a plain list with
// everything visible (the bars would be too small to tap).
export default function Timeline() {
  const [active, setActive] = useState(JOBS[0].id);

  return (
    <div className="timeline">
      <div className="track" role="group" aria-label="Internships in 2026">
        {MONTHS.map((m) => (
          <span key={m.name} className="month" style={{ left: pct(m.at) }}>
            {m.name}
          </span>
        ))}
        {JOBS.map((job) => (
          <button
            key={job.id}
            type="button"
            className="bar"
            aria-pressed={active === job.id}
            aria-label={`${job.role}, ${job.org}, ${job.dates}`}
            style={{ left: pct(job.start), width: pct(job.end - job.start) }}
            onClick={() => setActive(job.id)}
          >
            <span aria-hidden="true">{job.place === "Uttar Pradesh" ? job.org : job.place}</span>
          </button>
        ))}
      </div>
      <ol className="jobs">
        {JOBS.map((job) => (
          <li key={job.id} data-active={active === job.id || undefined}>
            <div>
              <p className="job-dates">{job.dates}</p>
              <h3>{job.org}</h3>
              <p className="job-role">
                {job.role}, {job.place}
              </p>
            </div>
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
