import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all";
  const styles =
    variant === "primary"
      ? "bg-accent text-ink hover:bg-body"
      : "border border-line text-body hover:border-transparent hover:bg-[linear-gradient(var(--color-surface),var(--color-surface))_padding-box,var(--wafer-gradient)_border-box] hover:border";

  if (external) {
    return (
      <a href={href} className={`${base} ${styles}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
