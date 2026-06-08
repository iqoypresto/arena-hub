import { type ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-4xl border border-dashed border-slate-300 bg-slate-50 px-8 py-16 text-center">
      {icon && (
        <div className="mb-6 text-6xl">
          {icon}
        </div>
      )}

      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-slate-500">
        {description}
      </p>

      {action && (
        <div className="mt-8">
          {action}
        </div>
      )}
    </div>
  );
}