import clsx from "clsx";
import { type ReactNode } from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;

  align?: "left" | "center";

  theme?: "light" | "dark";

  action?: ReactNode;

  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  description,

  align = "center",

  theme = "light",

  action,

  className,
}: SectionHeaderProps) {
  return (
    <div
      className={clsx(
        "mb-12",
        align === "center"
          ? "text-center"
          : "text-left",
        className
      )}
    >
      {badge && (
        <span
          className={clsx(
            "inline-flex rounded-full px-4 py-2 text-sm font-medium",
            theme === "light"
              ? "bg-lime-50 text-lime-600"
              : "bg-lime-400/10 text-lime-400"
          )}
        >
          {badge}
        </span>
      )}

      <div
        className={clsx(
          "mt-4 flex gap-4",
          align === "center"
            ? "flex-col items-center"
            : "items-start justify-between"
        )}
      >
        <div
          className={clsx(
            align === "center"
              ? "max-w-2xl"
              : "max-w-3xl"
          )}
        >
          <h2
            className={clsx(
              "text-4xl font-black md:text-5xl",
              theme === "light"
                ? "text-slate-900"
                : "text-white"
            )}
          >
            {title}
          </h2>

          {description && (
            <p
              className={clsx(
                "mt-4 text-lg",
                theme === "light"
                  ? "text-slate-500"
                  : "text-slate-400"
              )}
            >
              {description}
            </p>
          )}
        </div>

        {action}
      </div>
    </div>
  );
}