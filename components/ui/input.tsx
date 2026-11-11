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
            className="text-sm font-semibold text-[#1C1814]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          type={type}
          className={cn(
            "w-full h-12 px-4 rounded-xl bg-white border border-[#E8DEC9] text-[#1C1814] placeholder:text-[#7D725E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FA7410]/30 focus:border-[#FA7410] disabled:bg-[#F4ECDB]/40 disabled:cursor-not-allowed",
            error && "border-[#D64545] focus:ring-[#D64545]/30 focus:border-[#D64545]",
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

