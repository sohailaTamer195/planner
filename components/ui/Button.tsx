import React from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

/**
 * Reusable Button component with variants and animations
 * Variants:
 * - primary (terracotta): Main actions, default style
 * - secondary (charcoal): Alternative actions
 * - ghost: Transparent background, minimal style
 * Animations: hover lift (-translate-y-0.5), transition-all duration-200
 */
export function Button({
  variant = "primary",
  fullWidth = false,
  loading = false,
  disabled = false,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-bold transition-all duration-200 outline-none focus:ring-2";

  const variants = {
    primary:
      "bg-terracotta text-warm-sand hover:bg-muted-clay hover:-translate-y-0.5 active:translate-y-0 focus:ring-terracotta/30 disabled:opacity-70 disabled:hover:-translate-y-0",
    secondary:
      "bg-charcoal text-warm-sand hover:bg-charcoal/90 hover:-translate-y-0.5 active:translate-y-0 focus:ring-charcoal/30 disabled:opacity-70 disabled:hover:-translate-y-0",
    ghost:
      "bg-transparent text-charcoal hover:bg-charcoal/10 focus:ring-charcoal/30 disabled:opacity-50",
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
