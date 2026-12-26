"use client";

import dynamic from "next/dynamic";

// Loaded after the page's text, and only in the browser.
const Scene = dynamic(() => import("@/components/ui/horizon-hero-section").then((m) => m.Component), { ssr: false });

export default function CosmosScene() {
  return <Scene />;
}
