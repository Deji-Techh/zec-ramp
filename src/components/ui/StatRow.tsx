export interface Stat {
  label: string;
  value: string;
  unit?: string;
  delta?: { value: string; direction: 'up' | 'down' | 'flat' };
}

export function StatRow({ items }: { items: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-card border border-border bg-surface p-4">
          <p className="text-caption text-muted">{item.label}</p>
          <p className="mt-2 flex items-baseline gap-1 font-display text-title text-fg [font-variant-numeric:tabular-nums]">
            {item.value}
            {item.unit && <span className="text-caption font-normal text-muted">{item.unit}</span>}
          </p>
          {item.delta && (
            <p className={`mt-1 text-caption ${item.delta.direction === 'down' ? 'text-error' : item.delta.direction === 'up' ? 'text-success' : 'text-muted'}`}>
              {item.delta.value}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
