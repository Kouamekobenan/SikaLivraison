import * as React from "react";
import { cn } from "../../lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "neutral";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-[#FFF4EA] text-[#DE5E06] border-[#FFA865]",
    success: "bg-[#E4F4EA] text-[#2E8B57] border-[#A3D9B5]",
    warning: "bg-[#FFF3D6] text-[#C98A00] border-[#FFE199]",
    danger: "bg-[#FDE8E8] text-[#D64545] border-[#F8B4B4]",
    info: "bg-[#E3EEF9] text-[#2F6FB3] border-[#B5D3F2]",
    neutral: "bg-[#F4ECDB] text-[#5C5343] border-[#E8DEC9]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

