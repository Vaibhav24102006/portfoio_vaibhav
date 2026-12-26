"use client";

import { Component, ReactNode, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import IsometricCamera from "./IsometricCamera";
import SceneContent from "./SceneContent";
import Effects from "./Effects";
import RenderGate from "./RenderGate";
import { QualityContext, type Quality } from "./quality";
import type { FocusTarget } from "./models/types";

class WebGLErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.warn("3D lab failed:", error);
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const WINDOW_S = 2;

// Measures real frame rate. First a drop in resolution, then, if the device
// still can't keep up, back to the still image.
function FrameWatch({ active, onSlow, onStop }: { active: boolean; onSlow: () => void; onStop: () => void }) {
  const time = useRef(0);
  const frames = useRef(0);
  const bad = useRef(0);
  const skip = useRef(true);

  useEffect(() => {
    skip.current = true;
    time.current = 0;
    frames.current = 0;
  }, [active]);

  useFrame((_, delta) => {
    // The first frame after a pause carries the whole pause as its delta.
    if (skip.current) {
      skip.current = false;
      return;
    }
    time.current += Math.min(delta, 0.5);
    frames.current += 1;
    if (time.current < WINDOW_S) return;
    const fps = frames.current / time.current;
    time.current = 0;
    frames.current = 0;
    if (fps < 48) onSlow();
    bad.current = fps < 18 ? bad.current + 1 : 0;
    if (bad.current >= 3) onStop();
  });
  return null;
}

function ContextLossWatch({ onLost }: { onLost: () => void }) {
  const canvas = useThree((s) => s.gl.domElement);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [canvas, onLost]);
  return null;
}

export default function Scene({
  quality,
  active,
  focus,
  setFocus,
  onReady,
  onStop,
}: {
  quality: Quality;
  /** False while the lab is off screen: no frames are drawn at all. */
  active: boolean;
  focus: FocusTarget | null;
  setFocus: (focus: FocusTarget | null) => void;
  onReady: () => void;
  onStop: (reason: "slow" | "error") => void;
}) {
  const high = quality === "high";
  const [maxDpr, setMaxDpr] = useState(high ? 1.5 : 1.25);
  const [compiled, setCompiled] = useState(false);
  const [settled, setSettled] = useState(false);
  const transitionRef = useRef(0);
  const renderFadeRef = useRef(0);

  const handleClose = useCallback(() => setFocus(null), [setFocus]);
  const handleSlow = useCallback(() => setMaxDpr(1), []);
  const handleSlowStop = useCallback(() => onStop("slow"), [onStop]);
  const handleError = useCallback(() => onStop("error"), [onStop]);
  const handleCompiled = useCallback(() => setCompiled(true), []);
  const handleReady = useCallback(() => {
    setSettled(true);
    onReady();
  }, [onReady]);

  return (
    <div className="scene-canvas" aria-hidden="true">
      <WebGLErrorBoundary onError={handleError}>
        <Canvas
          // "percentage" is PCF. The default (PCFSoft) is swapped for it on the first
          // draw, which would throw away every shader compiled beforehand.
          shadows={high ? "percentage" : false}
          // Without the effects pass, "flat" keeps the same untouched colours.
          flat={!high}
          dpr={[1, maxDpr]}
          frameloop={active && compiled ? "always" : "never"}
          gl={{ antialias: !high, powerPreference: "high-performance" }}
        >
          <QualityContext.Provider value={quality}>
            <IsometricCamera focus={focus} transitionRef={transitionRef} />
            <ContextLossWatch onLost={handleError} />
            <Suspense fallback={null}>
              <SceneContent focus={focus} onFocus={setFocus} onClose={handleClose} renderFadeRef={renderFadeRef} />
              <RenderGate renderFadeRef={renderFadeRef} onCompiled={handleCompiled} onReady={handleReady} />
            </Suspense>
            {settled && <FrameWatch active={active} onSlow={handleSlow} onStop={handleSlowStop} />}
            {high && <Effects renderFadeRef={renderFadeRef} />}
          </QualityContext.Provider>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
