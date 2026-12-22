import React from 'react';

export interface DataRow {
  id: string;
  title: string;
  meta?: string;
  status?: React.ReactNode;
  trailing?: React.ReactNode;
  onSelect?: () => void;
}

export function DataList({ rows, empty }: { rows: DataRow[]; empty?: React.ReactNode }) {
  if (rows.length === 0 && empty) return <>{empty}</>;
  return (
    <ul className="divide-y divide-border rounded-card border border-border bg-surface">
      {rows.map((row) => (
        <li key={row.id}>
          <button
            type="button"
            onClick={row.onSelect}
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-fg">{row.title}</span>
              {row.meta && <span className="mt-0.5 block truncate text-caption text-muted">{row.meta}</span>}
            </span>
            {row.status}
            {row.trailing}
          </button>
        </li>
      ))}
    </ul>
  );
}
