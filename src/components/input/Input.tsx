"use client";

import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  errorText?: string;
  label?: string;
  wrapperClassName?: string;
}

export default function Input({
  id,
  wrapperClassName = "",
  placeholder = "",
  label = "",
  type = "text",
  error = false,
  errorText = "",
  required = false,
  ...rest
}: InputProps) {
  const errorId = errorText && id ? `${id}-error` : undefined;

  return (
    <div className={wrapperClassName}>
      <div
        className={`border transition duration-150 ease-in-out ${
          error
            ? "border-red focus-within:border-red"
            : "border-gray-gray4 focus-within:border-primary"
        }`}
      >
        <label
          htmlFor={id}
          className="text-primary placeholder-gray-gray4 px-2 pt-1.5 text-xs font-light"
        >
          {label} {required && <span className="text-red">*</span>}
        </label>
        <input
          aria-describedby={errorId}
          aria-invalid={error || undefined}
          className="text-primary w-full rounded-md px-2 pb-1.5 text-base font-light outline-none"
          id={id}
          placeholder={placeholder}
          required={required}
          type={type}
          {...rest}
        />
      </div>
      {errorText && (
        <p id={errorId} className="text-red mb-4 pl-2 text-xs">
          {errorText}
        </p>
      )}
    </div>
  );
}
