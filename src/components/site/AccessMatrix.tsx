"use client";

import { useState } from "react";

// A working model of an IDOR, the class of bug this portfolio is about. All
// names and invoice numbers are made up.
const USERS = ["Asha", "Bilal", "Chen", "Dara"];
const FIRST_ID = 1041;
const OWNER = [0, 1, 0, 2, 3, 1]; // record index -> user index

export default function AccessMatrix() {
  const [checked, setChecked] = useState(false);
  const [[user, record], setRequest] = useState<[number, number]>([0, 1]);

  const own = OWNER[record] === user;
  const allowed = own || !checked;
  const id = FIRST_ID + record;

  return (
    <figure className="matrix" data-checked={checked || undefined}>
      <div className="matrix-bar">
        <figcaption>Who can open which invoice?</figcaption>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          className="switch"
          onClick={() => setChecked((c) => !c)}
        >
          <span>Ownership check</span>
          <i aria-hidden="true" />
        </button>
      </div>

      <div className="matrix-grid" role="group" aria-label="Pick a user and an invoice to send a request">
        <span aria-hidden="true" />
        {OWNER.map((_, r) => (
          <span key={r} className="matrix-id" aria-hidden="true">
            {FIRST_ID + r}
          </span>
        ))}
        {USERS.map((name, u) => (
          <div key={name} className="matrix-row">
            <span className="matrix-user" aria-hidden="true">
              {name}
            </span>
            {OWNER.map((owner, r) => {
              const state = owner === u ? "own" : checked ? "denied" : "leak";
              return (
                <button
                  key={r}
                  type="button"
                  className="cell"
                  data-state={state}
                  aria-pressed={u === user && r === record}
                  aria-label={`${name} requests invoice ${FIRST_ID + r}`}
                  style={{ transitionDelay: `${(u + r) * 22}ms` }}
                  onClick={() => setRequest([u, r])}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="matrix-out" aria-live="polite">
        <p className="wire">
          <span>GET /invoices/{id}</span>
          <span>as {USERS[user].toLowerCase()}</span>
          <strong data-bad={(!own && allowed) || undefined}>{allowed ? "200 OK" : "403 Forbidden"}</strong>
        </p>
        <p>
          {own
            ? `${USERS[user]} opens their own invoice.`
            : allowed
              ? `${USERS[user]} just opened ${USERS[OWNER[record]]}'s invoice by changing the number.`
              : `The server checked who owns it and refused.`}
        </p>
      </div>
    </figure>
  );
}
