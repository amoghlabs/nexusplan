import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "danger" | "violet" | "mint";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-sun text-ink hover:bg-[#FFD355]",
  secondary: "bg-paper text-ink hover:bg-tint-butter",
  danger: "bg-tomato text-ink hover:bg-[#FF6358]",
  violet: "bg-violet text-paper hover:bg-[#7A5EFF]",
  mint: "bg-mint text-ink hover:bg-[#3DD3C5]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-[0.875rem] min-h-[44px]",
  md: "px-5 py-2.5 text-[1rem] min-h-[44px]",
  lg: "px-6 py-3 text-[1.125rem] min-h-[48px]",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`pressable-btn rounded-card font-sans font-bold tracking-tight inline-flex items-center justify-center gap-2 select-none disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  target,
  rel,
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={`pressable-btn rounded-card font-sans font-bold tracking-tight inline-flex items-center justify-center gap-2 select-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
