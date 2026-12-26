"use client";

import { useHoverInteraction } from "./useHoverInteraction";
import { useLabModel } from "../quality";
import type { FocusTarget } from "./types";

const KEY = "reactor";
const GROUND_OFFSET = 0.5;

export default function Reactor({
  position,
  scale = 1,
  isActive,
  onFocus,
  onClose,
}: {
  position: [number, number, number];
  scale?: number;
  isActive: boolean;
  onFocus: (focus: FocusTarget) => void;
  onClose: () => void;
}) {
  const scene = useLabModel("reactor");
  const { scale: hoverScale, handlers } = useHoverInteraction({
    isActive,
    onClick: () => (isActive ? onClose() : onFocus({ key: KEY, position })),
  });

  return (
    <group position={position} scale={scale}>
      <group scale={hoverScale} {...handlers}>
        <primitive object={scene} position={[0, GROUND_OFFSET, 0]} />
      </group>
    </group>
  );
}
