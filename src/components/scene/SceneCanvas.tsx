"use client";

import dynamic from "next/dynamic";
import { signalRenderReady } from "@/lib/renderReadyBridge";

// Full-screen version of the lab, used by LabViewWrapper. The live site loads
// the scene through components/site/Lab.tsx instead.
import type { FocusTarget } from "./models/types";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const noop = () => {};

export default function SceneCanvas({
  focus = null,
  setFocus = noop,
}: {
  focus?: FocusTarget | null;
  setFocus?: (focus: FocusTarget | null) => void;
}) {
  return (
    <Scene
      quality="high"
      active
      focus={focus}
      setFocus={setFocus}
      onReady={signalRenderReady}
      onStop={signalRenderReady}
    />
  );
}
