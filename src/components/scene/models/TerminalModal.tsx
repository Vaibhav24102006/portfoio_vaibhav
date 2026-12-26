"use client";

// Shared panel for every place in the lab.
export default function TerminalModal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const handleClose = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    onClose();
  };

  return (
    <div
      className="lab-modal"
      // Contain all pointer and touch events so they don't fall through to the WebGL canvas underneath
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="lab-modal-head">
        <h3>{title}</h3>
        <button
          type="button"
          onClick={handleClose}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="lab-close"
          aria-label="Close panel"
        >
          Close
        </button>
      </div>
      {children}
    </div>
  );
}
