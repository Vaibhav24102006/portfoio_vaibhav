// The clickable places in the 3D lab. Positions match SceneContent.tsx,
// Pillars.tsx and MOUNT_POINTS/CONDUITS in EnvironmentArchitecture.tsx.
type Vec3 = [number, number, number];

export type LabPoint = { key: string; label: string; position: Vec3; project?: string };

export const LAB_POINTS: LabPoint[] = [
  { key: "guardian", label: "About me", position: [0, 0.08, 0] },
  { key: "reactor", label: "Tools", position: [-3.15, 0.08, -2.4] },
  { key: "pillar-0", label: "Complaint Analysis", position: [-3.8, 0.08, 2.8], project: "complaint-analysis" },
  { key: "pillar-1", label: "AngelGuard", position: [0, 0.08, 2.8], project: "anglebot" },
  { key: "pillar-2", label: "ForensicFlow", position: [3.8, 0.08, 2.8], project: "forensicflow" },
  { key: "portal", label: "Contact", position: [0, 0.08, -3.8] },
];

export const pointPosition = (key: string): Vec3 => LAB_POINTS.find((p) => p.key === key)?.position ?? [0, 0, 0];
