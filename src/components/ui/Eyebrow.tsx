import React from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  theme?: "light" | "dark";
}

export function Eyebrow({ children, className, theme = "light" }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full",
        theme === "light"
          ? "bg-[#f7f3f4] text-[#6e1f35] border border-[#e8e1e4]"
          : "bg-white/10 text-white/90 border border-white/20",
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          theme === "light" ? "bg-[#6e1f35]" : "bg-white"
        )}
      />
      {children}
    </div>
  );
}
