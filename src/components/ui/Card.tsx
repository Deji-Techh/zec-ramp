import React from 'react';

export function Card({ className = '', ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-card border border-border bg-surface p-4 ${className}`}
      {...rest}
    />
  );
}

export function CardTitle({ className = '', ...rest }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={`font-display text-base font-semibold text-fg ${className}`} {...rest} />;
}
