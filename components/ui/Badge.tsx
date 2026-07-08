import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "sun" | "mountain" | "outline";
  size?: "sm" | "md";
  className?: string;
}

const variantClasses = {
  default: "bg-earth-100 text-earth-700 dark:bg-earth-800 dark:text-earth-300",
  sun: "bg-sun-100 text-sun-800 dark:bg-sun-900/50 dark:text-sun-200",
  mountain:
    "bg-mountain-100 text-mountain-800 dark:bg-mountain-900/50 dark:text-mountain-200",
  outline:
    "border border-earth-300 text-earth-600 dark:border-earth-600 dark:text-earth-400",
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
};

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}
