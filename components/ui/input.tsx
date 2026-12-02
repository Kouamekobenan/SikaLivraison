"use client";

import * as React from "react";
import { cn } from "../../lib/utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, type = "text", ...props }, ref) => {
    const inputId = id || React.useId();

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-bold text-[#121115]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          type={type}
          className={cn(
            "w-full h-11 px-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DEC9] text-sm font-medium text-[#121115] placeholder:text-[#7A7468] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E52E2D]/15 focus:border-[#E52E2D] disabled:bg-[#F4EDE2]/50 disabled:cursor-not-allowed",
            error && "border-[#D64545] focus:ring-[#D64545]/25 focus:border-[#D64545]",
            className
          )}
          {...props}
        />
        {hint && !error && (
          <span className="text-xs text-[#7D725E]">{hint}</span>
        )}
        {error && (
          <span className="text-xs font-medium text-[#D64545]">{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

