"use client";

import { Clone } from "@react-three/drei";
import { LAB_POINTS } from "@/lib/labPoints";
import { useHoverInteraction } from "./useHoverInteraction";
import { useLabModel } from "../quality";
import type { FocusTarget } from "./types";

// Smaller than the Guardian (4) so the row of three doesn't outweigh it. The
// pillar model is about 1 unit wide, so 3.8 spacing leaves a small gap.
const BASE_SCALE = 3.4;
const GROUND_OFFSET = 0.4636;
const PILLARS = LAB_POINTS.filter((p) => p.project);

function Pillar({
  target,
  isActive,
  onFocus,
  onClose,
}: {
  target: FocusTarget;
  isActive: boolean;
  onFocus: (focus: FocusTarget) => void;
  onClose: () => void;
}) {
  const scene = useLabModel("pillar");
  const { scale, handlers } = useHoverInteraction({
    isActive,
    onClick: () => (isActive ? onClose() : onFocus(target)),
  });

  return (
    <group position={target.position} scale={BASE_SCALE * scale} {...handlers}>
      <Clone object={scene} position={[0, GROUND_OFFSET, 0]} />
    </group>
  );
}

export default function Pillars({
  focus,
  onFocus,
  onClose,
}: {
  focus: FocusTarget | null;
  onFocus: (focus: FocusTarget) => void;
  onClose: () => void;
}) {
  return (
    <>
      {PILLARS.map(({ key, position }) => (
        <Pillar
          key={key}
          target={{ key, position }}
          isActive={focus?.key === key}
          onFocus={onFocus}
          onClose={onClose}
        />
      ))}
    </>
  );
}
