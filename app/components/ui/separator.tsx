import * as React from "react";
import { cn } from "../utils";

export function Separator({
  className = "",
  orientation = "horizontal",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <div
      role="separator"
      className={cn(
        "ui-separator",
        orientation === "horizontal" && "ui-separator-horizontal",
        orientation === "vertical" && "w-px h-full",
        className
      )}
      {...props}
    />
  );
}
