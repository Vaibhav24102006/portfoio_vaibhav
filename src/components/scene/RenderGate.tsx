"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { WebGLRenderTarget } from "three";
import { useQuality } from "./quality";

// Frames to draw before showing the scene, so shaders and shadow maps have
// settled. The timeout keeps slow devices from waiting on a frame count.
const SETTLE_FRAMES = 12;
const SETTLE_TIMEOUT_MS = 800;
const FADE_MS = 500;
const COMPILE_TIMEOUT_MS = 6000;

// Last child of the scene's Suspense boundary, so it only mounts once every
// model has loaded. The poster image stays on top until onReady fires.
export default function RenderGate({
  renderFadeRef,
  onCompiled,
  onReady,
}: {
  renderFadeRef: React.RefObject<number>;
  /** Shaders are built: the scene can start drawing without freezing the page. */
  onCompiled: () => void;
  onReady: () => void;
}) {
  const get = useThree((s) => s.get);
  const high = useQuality() === "high";
  const frames = useRef(0);
  const settleStart = useRef<number | null>(null);
  const fadeStart = useRef<number | null>(null);
  const done = useRef(false);

  useEffect(() => {
    const { gl, scene, camera } = get();
    let live = true;
    // The effects pass draws into an off-screen target, which needs different
    // shaders from drawing to the page. Compile the ones that will be used.
    const target = high ? new WebGLRenderTarget(1, 1) : null;
    if (target) gl.setRenderTarget(target);
    const compiled = gl.compileAsync(scene, camera);
    gl.setRenderTarget(null);
    const timeout = new Promise((resolve) => setTimeout(resolve, COMPILE_TIMEOUT_MS));
    void Promise.race([compiled, timeout]).finally(() => {
      target?.dispose();
      if (live) onCompiled();
    });
    return () => {
      live = false;
    };
  }, [get, high, onCompiled]);

  useFrame(({ gl }) => {
    if (done.current) return;
    const now = performance.now();
    settleStart.current ??= now;
    if (frames.current < SETTLE_FRAMES && now - settleStart.current < SETTLE_TIMEOUT_MS) {
      frames.current += 1;
      return;
    }
    fadeStart.current ??= now;
    const fade = Math.min(1, (now - fadeStart.current) / FADE_MS);
    renderFadeRef.current = fade;
    if (fade < 1) return;
    done.current = true;
    // Nothing that casts a shadow ever moves, so the maps never need redrawing.
    gl.shadowMap.autoUpdate = false;
    onReady();
  });

  return null;
}
