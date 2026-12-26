"use client";

import { useState } from "react";
import { LINKS } from "@/lib/site";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy address");

  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        navigator.clipboard
          .writeText(LINKS.email)
          .then(() => setLabel("Copied"))
          .catch(() => setLabel("Couldn't copy, select it instead"));
        setTimeout(() => setLabel("Copy address"), 2500);
      }}
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}
