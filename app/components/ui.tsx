import type { ReactNode } from "react";

export function Arrow() {
  return (
    <svg className="ar" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 16L16 8" />
      <path d="M9.5 8H16V14.5" />
    </svg>
  );
}

export function CaseFigure({ children }: { children: ReactNode }) {
  return <figure className="cfig"><div className="win">{children}</div></figure>;
}
