'use client';

import React, { InputHTMLAttributes, forwardRef } from 'react';
import { motion } from 'framer-motion';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(!!props.value);

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <input
          ref={ref}
          type="text"
          placeholder=" "
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => {
            setHasValue(!!e.target.value);
            props.onChange?.(e);
          }}
          className={`w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border-2 transition-all focus:outline-none focus:ring-0 ${
            error
              ? 'border-red-400 dark:border-red-500'
              : isFocused
                ? 'border-blue-500 dark:border-blue-400'
                : 'border-gray-200 dark:border-slate-700'
          } text-gray-900 dark:text-white placeholder-transparent ${className}`}
          {...props}
        />
        <motion.label
          animate={{
            y: isFocused || hasValue ? -24 : 0,
            scale: isFocused || hasValue ? 0.85 : 1,
            x: isFocused || hasValue ? -8 : 0,
          }}
          className={`absolute left-4 top-3.5 transition-colors pointer-events-none ${
            error
              ? 'text-red-500 dark:text-red-400'
              : isFocused
                ? 'text-blue-500 dark:text-blue-400'
                : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          {label}
        </motion.label>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1 text-sm text-red-500 dark:text-red-400"
          >
            {error}
          </motion.p>
        )}
      </motion.div>
    );
  }
);

FloatingInput.displayName = 'FloatingInput';
