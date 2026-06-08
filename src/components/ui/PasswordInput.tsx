import {
  forwardRef,
  type InputHTMLAttributes,
  useState,
} from "react";

import clsx from "clsx";

import {
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

interface PasswordInputProps
  extends InputHTMLAttributes<HTMLInputElement> {}

const PasswordInput = forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(
  ({ className, ...props }, ref) => {
    const [show, setShow] =
      useState(false);

    return (
      <div className="relative">
        <input
          ref={ref}
          type={
            show
              ? "text"
              : "password"
          }
          className={clsx(
            `
            w-full
            rounded-2xl
            border
            border-slate-200
            bg-white

            px-4
            py-3

            pr-12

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

        <button
          type="button"
          onClick={() =>
            setShow(!show)
          }
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            text-slate-400
            hover:text-slate-700
          "
        >
          {show ? (
            <FaEyeSlash />
          ) : (
            <FaEye />
          )}
        </button>
      </div>
    );
  }
);

PasswordInput.displayName =
  "PasswordInput";

export default PasswordInput;