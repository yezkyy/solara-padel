"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "white" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e1f35] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]";

    const variantStyles = {
      primary:
        "bg-[#6e1f35] text-white hover:bg-[#481323] shadow-sm hover:shadow-md",
      secondary:
        "bg-[#f7f3f4] text-[#252124] hover:bg-[#eae2e5] border border-[#e8e1e4]",
      outline:
        "border border-[#e8e1e4] bg-transparent text-[#252124] hover:border-[#6e1f35] hover:text-[#6e1f35]",
      white:
        "bg-white text-[#481323] hover:bg-[#f7f3f4] shadow-sm font-semibold",
      ghost:
        "bg-transparent text-[#252124] hover:bg-[#f7f3f4] hover:text-[#6e1f35]",
    };

    const sizeStyles = {
      sm: "h-9 px-4 text-xs rounded-full gap-1.5",
      md: "h-11 px-6 text-sm rounded-full gap-2",
      lg: "h-13 px-8 text-base rounded-full gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
