import * as React from "react";
import { cn } from "../utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number; // 0 - 100
}

export function Progress({
  value = 0,
  className = "",
  ...props
}: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={cn("ui-progress", className)} {...props}>
      <div
        className="ui-progress-indicator"
        style={{ transform: `translateX(-${100 - clamped}%)` }}
      />
    </div>
  );
}
