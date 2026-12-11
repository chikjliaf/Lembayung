import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "butter" | "blue" | "burgundy" | "white";
  className?: string;
};

const variants = {
  butter: "bg-butter text-burgundy border border-burgundy/40",
  blue: "bg-babyblue text-burgundy border border-burgundy/40",
  burgundy: "bg-burgundy text-cream",
  white: "bg-white text-burgundy border border-burgundy/30",
};

export default function Badge({ children, variant = "butter", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}