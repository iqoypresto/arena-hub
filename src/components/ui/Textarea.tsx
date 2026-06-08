import {
  forwardRef,
  type TextareaHTMLAttributes,
} from "react";

import clsx from "clsx";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaProps
>(
  (
    { className, ...props },
    ref
  ) => {
    return (
      <textarea
        ref={ref}
        className={clsx(
          `
          min-h-35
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
  }
);

Textarea.displayName = "Textarea";

export default Textarea;