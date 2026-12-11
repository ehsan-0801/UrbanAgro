import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-sm font-semibold text-black">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-black shadow-sm placeholder:text-black/55 focus:border-black focus:outline-none focus:ring-2 focus:ring-[#1f7a4d]/25 ${
            error ? 'border-red-500' : 'border-black/30'
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
