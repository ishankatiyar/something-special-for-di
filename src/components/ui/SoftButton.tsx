import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "quiet" | "moon";
}

/** The site's one button style: calm, rounded, generous touch target. */
export function SoftButton({ children, variant = "primary", className = "", ...rest }: Props) {
  const styles = {
    primary:
      "bg-teal text-ivory shadow-[0_10px_30px_-12px_rgba(50,107,104,0.7)] hover:bg-teal-deep",
    quiet: "border border-gold/60 bg-ivory/70 text-ink hover:border-gold hover:bg-white",
    moon: "border border-ivory/40 bg-ivory/10 text-ivory hover:bg-ivory/20",
  }[variant];

  return (
    <button
      type="button"
      {...rest}
      className={`font-heading inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-lg tracking-wide transition-all duration-500 ease-out hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
