"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import PillarModal from "@/components/scene/models/PillarModal";
import TerminalModal from "@/components/scene/models/TerminalModal";
import type { FocusTarget } from "@/components/scene/models/types";
import { LAB_POINTS } from "@/lib/labPoints";
import { getProject, LINKS } from "@/lib/site";

// three.js and the models are only fetched once this renders, which happens
// when the section is near the screen on a capable desktop, or on request.
const Scene = dynamic(() => import("@/components/scene/Scene"), { ssr: false });

type Phase = "idle" | "loading" | "ready" | "stopped" | "unsupported";
type Quality = "high" | "low";

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

const isDesktop = () => matchMedia("(min-width: 1024px) and (pointer: fine)").matches;

function shouldAutoStart() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return (
    isDesktop() &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    (nav.hardwareConcurrency ?? 8) >= 4 &&
    !nav.connection?.saveData
  );
}

export default function Lab() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [quality, setQuality] = useState<Quality>("low");
  const [onScreen, setOnScreen] = useState(false);
  const [focus, setFocus] = useState<FocusTarget | null>(null);

  const start = useCallback(() => {
    if (!hasWebGL()) {
      setPhase("unsupported");
      return;
    }
    setQuality(isDesktop() ? "high" : "low");
    setPhase((p) => (p === "idle" || p === "stopped" ? "loading" : p));
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let idle = 0;
    const later = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 200));
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        if (shouldAutoStart()) idle = later(start, { timeout: 1500 }) as number;
      },
      { rootMargin: "300px" }
    );
    const visible = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    near.observe(stage);
    visible.observe(stage);
    return () => {
      near.disconnect();
      visible.disconnect();
      (window.cancelIdleCallback ?? window.clearTimeout)(idle);
    };
  }, [start]);

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFocus(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focus]);

  const close = useCallback(() => setFocus(null), []);
  const stop = useCallback((reason: "slow" | "error") => {
    setPhase(reason === "slow" ? "stopped" : "unsupported");
    setFocus(null);
  }, []);
  const ready = useCallback(() => setPhase("ready"), []);

  const running = phase === "loading" || phase === "ready";

  return (
    <div className="lab">
      <div className="lab-stage" ref={stageRef} data-phase={phase}>
        <Image src="/lab-poster.webp" alt="" fill sizes="100vw" className="lab-poster" />
        {running && (
          <Scene quality={quality} active={onScreen} focus={focus} setFocus={setFocus} onReady={ready} onStop={stop} />
        )}
        {!running && (
          <div className="lab-start">
            {phase === "unsupported" ? (
              <p>3D isn&apos;t available in this browser. Everything in the lab is also listed below.</p>
            ) : (
              <button type="button" className="btn btn-main" onClick={start}>
                {phase === "stopped" ? "Run it again" : "Start the 3D view"}
              </button>
            )}
            {phase === "stopped" && <p>Stopped because it was running slowly on this device.</p>}
          </div>
        )}
        {phase === "loading" && <p className="lab-loading">Loading 3D view</p>}
      </div>

      <div className="lab-points" role="group" aria-label="Places in the lab">
        {LAB_POINTS.map((p) => (
          <button
            key={p.key}
            type="button"
            aria-pressed={focus?.key === p.key}
            onClick={() => setFocus(focus?.key === p.key ? null : { key: p.key, position: p.position })}
          >
            {p.label}
          </button>
        ))}
      </div>

      {focus && (
        <div className="lab-panel">
          <LabPanel id={focus.key} onClose={close} />
        </div>
      )}
    </div>
  );
}

function LabPanel({ id, onClose }: { id: string; onClose: () => void }) {
  const point = LAB_POINTS.find((p) => p.key === id);
  if (!point) return null;
  if (point.project) {
    const project = getProject(point.project);
    return project ? <PillarModal project={project} onClose={onClose} /> : null;
  }
  return (
    <TerminalModal title={point.label} onClose={onClose}>
      {id === "guardian" && (
        <>
          <p>I test web applications for access-control flaws and build security tools in Python.</p>
          <Link href="/about">More about me</Link>
        </>
      )}
      {id === "reactor" && (
        <>
          <p>Burp Suite, Python, FastAPI, static analysis of programs and Android apps, and local AI models.</p>
          <a href="#skills">See where I&apos;ve used them</a>
        </>
      )}
      {id === "portal" && (
        <>
          <p>Email is the best way to reach me.</p>
          <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        </>
      )}
    </TerminalModal>
  );
}
