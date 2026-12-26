"use client";

import { useHoverInteraction } from "./useHoverInteraction";
import { useLabModel } from "../quality";
import type { FocusTarget } from "./types";

const PEDESTAL_HEIGHT = 0.3;
const PEDESTAL_RADIUS = 1.4;
const GROUND_OFFSET = 0.4353;
const KEY = "guardian";

export default function Guardian({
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
  const scene = useLabModel("guardian");
  const { scale: hoverScale, handlers } = useHoverInteraction({
    isActive,
    onClick: () => (isActive ? onClose() : onFocus({ key: KEY, position })),
  });

  return (
    <group position={position} scale={scale}>
      {/* Pedestal */}
      <mesh position={[0, PEDESTAL_HEIGHT / 2, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[PEDESTAL_RADIUS, PEDESTAL_RADIUS * 1.1, PEDESTAL_HEIGHT, 8]} />
        <meshStandardMaterial color="#3a3a44" metalness={0.6} roughness={0.4} />
      </mesh>

      <group position={[0, PEDESTAL_HEIGHT, 0]} scale={hoverScale} {...handlers}>
        <primitive object={scene} position={[0, GROUND_OFFSET, 0]} />
      </group>
    </group>
  );
}
