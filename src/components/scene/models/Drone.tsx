"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useLabModel } from "../quality";

// Slow yaw sweep, mutated on the ref each frame so React never re-renders.
const SCAN_SPEED = 0.35;
const SCAN_AMPLITUDE = 0.6;

export default function Drone({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const scene = useLabModel("drone");
  const scanRef = useRef<Group>(null);

  useFrame((state) => {
    if (scanRef.current) {
      scanRef.current.rotation.y = Math.sin(state.clock.elapsedTime * SCAN_SPEED) * SCAN_AMPLITUDE;
    }
  });

  return (
    <group ref={scanRef} position={position} scale={scale}>
      <primitive object={scene} />
    </group>
  );
}
