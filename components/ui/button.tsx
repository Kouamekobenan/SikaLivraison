"use client";

import * as React from "react";
import { cn } from "../../lib/utils/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-bold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none rounded-2xl cursor-pointer select-none";

    const variants = {
      primary:
        "bg-[#FA7410] text-[#1C1814] hover:bg-[#DE5E06] hover:text-white shadow-sm hover:shadow",
      secondary:
        "bg-[#F4ECDB] text-[#1C1814] hover:bg-[#E8DEC9] border border-[#E8DEC9]",
      outline:
        "border-2 border-[#E8DEC9] text-[#1C1814] hover:bg-[#F4ECDB] hover:border-[#D3C7AE]",
      ghost: "text-[#5C5343] hover:bg-[#F4ECDB] hover:text-[#1C1814]",
      danger: "bg-[#D64545] text-white hover:bg-[#b83838]",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm gap-1.5",
      md: "h-12 px-5 text-base gap-2",
      lg: "h-14 px-6 text-lg gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

