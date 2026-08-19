import type { ReactNode } from "react";

export default function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-accent/10 px-3 py-1 font-latin text-xs text-accent">
      {children}
    </span>
  );
}
