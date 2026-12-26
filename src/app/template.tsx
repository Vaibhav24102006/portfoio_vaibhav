import { ViewTransition } from "react";

// A template remounts when the top-level route changes, so this gives pages a
// short cross-fade. Browsers without the View Transitions API just navigate.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
