import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, id, className = '', ...rest }: InputProps) {
  const inputId = id ?? rest.name;
  return (
    <label className="block" htmlFor={inputId}>
      {label && <span className="mb-1 block text-xs font-medium text-muted">{label}</span>}
      <input
        id={inputId}
        className={`h-10 w-full rounded-control border bg-surface px-3 text-sm text-fg placeholder:text-faint focus:outline-none focus:ring-1 focus:ring-accent ${error ? 'border-error' : 'border-border'} ${className}`}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-error">{error}</span>}
    </label>
  );
}
