import { forwardRef } from "react";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: "default" | "filled" | "outlined";
  size?: "sm" | "md" | "lg";
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      variant = "outlined",
      size = "md",
      className = "",
      ...props
    },
    ref,
  ) => {
    const baseClasses = "w-full transition-colors focus:outline-none";

    const sizeClasses = {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-3 text-base",
      lg: "px-5 py-4 text-lg",
    };

    const variantClasses = {
      default:
        "border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500",
      filled:
        "bg-gray-100 border-0 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500",
      outlined:
        "border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500",
    };

    const inputClasses = `
      ${baseClasses}
      ${sizeClasses[size]}
      ${variantClasses[variant]}
      ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
      ${leftIcon ? "pl-10" : ""}
      ${rightIcon ? "pr-10" : ""}
      ${className}
    `.trim();

    return (
      <div className="w-full">
        {label ? (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
        ) : null}

        <div className="relative">
          {leftIcon ? (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-400">{leftIcon}</span>
            </div>
          ) : null}

          <input ref={ref} className={inputClasses} {...props} />

          {rightIcon ? (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <span className="text-gray-400">{rightIcon}</span>
            </div>
          ) : null}
        </div>

        {error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}

        {helperText && !error ? (
          <p className="mt-1 text-sm text-gray-500">{helperText}</p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
