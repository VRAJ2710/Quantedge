import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  subtitle?: string;
  children?: ReactNode;
}

export function Card({
  className,
  title,
  description,
  subtitle,
  children,
  ...props
}: CardProps) {
  return (
    <div className={cn("terminal-card p-4", className)} {...props}>
      {(title || description || subtitle) && (
        <header className="mb-3 space-y-1">
          {title ? <h3 className="text-sm font-semibold text-text-primary">{title}</h3> : null}
          {description ? <p className="text-xs text-text-secondary">{description}</p> : null}
          {subtitle ? <p className="text-xs text-text-muted">{subtitle}</p> : null}
        </header>
      )}
      {children}
    </div>
  );
}
