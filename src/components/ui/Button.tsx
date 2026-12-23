import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "gold" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-offwhite hover:bg-forest-dark border border-forest shadow-sm",
  secondary:
    "bg-ivory text-forest hover:bg-ivory-dark border border-sand-border",
  outline:
    "bg-transparent text-forest border border-forest/35 hover:border-forest hover:bg-forest/5",
  gold: "bg-gold text-white hover:bg-gold/90 border border-gold shadow-sm",
  ghost: "bg-transparent text-forest hover:bg-ivory border border-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs font-semibold tracking-wide",
  md: "px-5 py-2.5 text-sm font-semibold",
  lg: "px-6 py-3.5 text-sm md:text-base font-semibold",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full transition-colors duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: LinkButtonProps) {
  const classes = cn(
    baseClasses,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
