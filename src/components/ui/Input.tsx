import {
  forwardRef,
  type InputHTMLAttributes,
} from "react";

import clsx from "clsx";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<
  HTMLInputElement,
  InputProps
>(({ className, ...props }, ref) => {
  return (
    <input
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
    />
  );
});

Input.displayName = "Input";

export default Input;