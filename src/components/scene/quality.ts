"use client";

import { createContext, useContext } from "react";
import { useGLTF } from "@react-three/drei";

export type Quality = "high" | "low";

export const QualityContext = createContext<Quality>("high");
export const useQuality = () => useContext(QualityContext);

// Simplified copies of the originals in public/models: about 36k triangles
// each for "high" and 9k for "low" (the originals are 350-500k). They use
// meshopt compression, whose decoder is bundled, so nothing loads from a CDN.
export function useLabModel(name: string) {
  return useGLTF(`/models/${useQuality()}/${name}.glb`, false, true).scene;
}
