"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, SMAA } from "@react-three/postprocessing";
import type { BloomEffect } from "postprocessing";

// Bloom's resting intensity. RenderGate fades it in from 0 so the first
// frames never flash.
const BLOOM_INTENSITY = 0.6;

// Desktop only. The composer's default 8x multisampling was the single most
// expensive thing on the site, so edges are smoothed with SMAA instead. The
// vignette is CSS (.lab-stage::after).
export default function Effects({ renderFadeRef }: { renderFadeRef: React.RefObject<number> }) {
  const bloomRef = useRef<BloomEffect>(null);

  useFrame(() => {
    if (bloomRef.current) bloomRef.current.intensity = BLOOM_INTENSITY * renderFadeRef.current;
  });

  return (
    <EffectComposer multisampling={0}>
      <SMAA />
      <Bloom ref={bloomRef} luminanceThreshold={0.75} luminanceSmoothing={0.9} intensity={0} mipmapBlur />
    </EffectComposer>
  );
}
