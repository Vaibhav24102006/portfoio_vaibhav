"use client";

import Link from "next/link";
import type { Project } from "@/lib/site";
import TerminalModal from "./TerminalModal";

export default function PillarModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <TerminalModal title={project.title} onClose={onClose}>
      <p>{project.summary}</p>
      <Link href={`/projects/${project.slug}`}>View details</Link>
    </TerminalModal>
  );
}
