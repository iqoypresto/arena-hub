import {
  forwardRef,
  type SelectHTMLAttributes,
} from "react";

import clsx from "clsx";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {}

const Select = forwardRef<
  HTMLSelectElement,
  SelectProps
>(
  (
    { className, children, ...props },
    ref
  ) => {
    return (
      <select
        ref={ref}
        className={clsx(
          `
          w-full

          rounded-2xl

          border
          border-slate-200

          bg-white

          px-4
          py-3

          outline-none

          transition

          focus:border-lime-400
          focus:ring-4
          focus:ring-lime-100
          `,
          className
        )}
        {...props}
      >
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";

export default Select;