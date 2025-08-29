import * as React from "react";
import { cn } from "../utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "destructive";
}

export function Badge({
  variant = "default",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        "ui-badge",
        variant === "default" && "ui-badge-default",
        variant === "outline" && "ui-badge-outline",
        variant === "destructive" && "ui-badge-destructive",
        className
      )}
      {...props}
    />
  );
}
