import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "butter" | "light" | "ghost";
  size?: "sm" | "md";
  className?: string;
};

const variants = {
  primary: "border-2 border-burgundy bg-burgundy text-cream hover:-translate-y-0.5 hover:bg-butter hover:text-burgundy hover:shadow-lg hover:shadow-burgundy/20",
  outline: "border-2 border-burgundy text-burgundy hover:bg-burgundy/5",
  butter: "bg-butter text-burgundy border-2 border-burgundy hover:bg-butter/80",
  light: "bg-cream text-burgundy border-2 border-burgundy hover:bg-cream/80",
  ghost: "border-2 border-cream text-cream hover:border-butter hover:bg-butter hover:text-burgundy",
};

const sizes = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-6 py-3 text-sm",
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full font-bold transition duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}