import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article" | "button";
  onClick?: () => void;
}

export function Card({
  children,
  className,
  hover = true,
  as: Component = "div",
  onClick,
}: CardProps) {
  return (
    <Component
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-earth-200 dark:border-earth-700",
        "bg-white dark:bg-earth-800/80",
        "shadow-card transition-all duration-300",
        hover &&
          "cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5 hover:border-mountain-200 dark:hover:border-mountain-700",
        className
      )}
    >
      {children}
    </Component>
  );
}
