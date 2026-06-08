import { type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  variant?: "primary" | "secondary" | "outline" | "ghost";

  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        `
        inline-flex
        items-center
        justify-center

        font-semibold

        transition-all
        duration-300

        active:scale-[0.98]
        `,
        
        // ======================
        // Variants
        // ======================
        {
          // Primary
          "bg-lime-400 text-black hover:bg-lime-300 hover:scale-[1.02]":
            variant === "primary",

          // Secondary
          "bg-slate-900 text-white hover:bg-slate-800":
            variant === "secondary",

          // Outline
          "border border-slate-300 bg-white text-slate-700 hover:border-lime-400 hover:text-lime-600":
            variant === "outline",

          // Ghost
          "bg-transparent text-slate-700 hover:bg-slate-100":
            variant === "ghost",
        },

        // ======================
        // Sizes
        // ======================
        {
          "px-4 py-2 text-sm rounded-xl":
            size === "sm",

          "px-6 py-3 text-base rounded-2xl":
            size === "md",

          "px-8 py-4 text-lg rounded-2xl":
            size === "lg",
        },

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}