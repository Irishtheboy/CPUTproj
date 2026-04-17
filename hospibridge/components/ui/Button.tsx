import clsx from "clsx";
import { ReactNode } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "brand";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const variants = {
  primary:  "bg-[#0d1420] hover:bg-[#1a2232] text-white shadow-sm",
  brand:    "bg-[#d4891a] hover:bg-[#b86e10] text-white shadow-sm shadow-amber-200",
  secondary:"bg-[#f0f2f5] hover:bg-[#e2e6ed] text-[#0d1420]",
  outline:  "border border-[#e2e6ed] bg-white hover:border-[#c8d0db] hover:bg-[#f8f9fb] text-[#2a3444] shadow-sm",
  ghost:    "text-[#5f6b7c] hover:bg-[#f0f2f5] hover:text-[#0d1420]",
  danger:   "bg-red-600 hover:bg-red-700 text-white shadow-sm",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs gap-1.5 rounded-lg",
  md: "px-4 py-2 text-[13px] gap-2 rounded-xl",
  lg: "px-5 py-2.5 text-sm gap-2 rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#d4891a] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed tracking-tight",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {loading && (
        <svg className="animate-spin h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
        </svg>
      )}
      {children}
    </button>
  );
}
