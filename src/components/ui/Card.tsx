import { type ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={clsx(
        `
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-slate-200
        bg-white
        p-6
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-lime-300
        hover:shadow-[0_25px_80px_rgba(0,0,0,0.12)]
        `,
        className
      )}
    >
      <div className="absolute inset-0 bg-linear-to-br from-lime-400/0 via-lime-400/0 to-lime-400/5 opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}