import React from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Button } from './Button.tsx';
import { Input } from './Input.tsx';
import { EmptyState } from './EmptyState.tsx';

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  media,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary: React.ReactNode;
  secondary?: React.ReactNode;
  media?: React.ReactNode;
}) {
  return (
    <section className="grid items-center gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
      <div className="flex flex-col items-start gap-4">
        {eyebrow && (
          <p className="text-micro font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>
        )}
        <h2 className="max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-fg sm:text-5xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-muted">{description}</p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {primary}
          {secondary}
        </div>
      </div>
      <div className="min-w-0 overflow-hidden rounded-card border border-border bg-surface">
        {media ?? (
          <div className="flex aspect-[4/3] items-center justify-center bg-surface-raised p-6 text-center text-caption text-faint">
            Product visual — replace with a real screenshot or generated image.
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Search + filters                                                    */
/* ------------------------------------------------------------------ */

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search records',
  filters,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  filters?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">{placeholder}</span>
        <Search
          size={16}
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint"
        />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-11 w-full rounded-control border border-border bg-surface pl-9 pr-3 text-sm text-fg placeholder:text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        />
      </label>
      {filters && <div className="flex shrink-0 items-center gap-2">{filters}</div>}
    </div>
  );
}

export function FilterBar({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: string; label: string; count?: number }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="toolbar" aria-label="Filters" className="flex gap-2 overflow-x-auto pb-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cx(
              'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-caption transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              active
                ? 'border-accent bg-accent-soft font-medium text-accent'
                : 'border-border bg-surface text-muted hover:text-fg',
            )}
          >
            {option.label}
            {option.count !== undefined && <span className="text-faint">{option.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

export function TrendChart({
  title,
  period,
  points,
  format = (value) => String(value),
}: {
  title: string;
  period: string;
  points: Array<{ label: string; value: number }>;
  format?: (value: number) => string;
}) {
  if (points.length < 2) {
    return <EmptyState title="No trend yet" hint="Data appears once there are at least two periods." />;
  }
  const width = 640;
  const height = 180;
  const pad = 24;
  const values = points.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = (width - pad * 2) / (points.length - 1);
  const coords = points.map((point, index) => {
    const x = pad + index * step;
    const y = height - pad - ((point.value - min) / span) * (height - pad * 2);
    return { x, y, ...point };
  });
  const line = coords.map((point) => `${point.x},${point.y}`).join(' ');
  return (
    <section className="rounded-card border border-border bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-fg">{title}</h2>
        <span className="text-caption text-muted">{period}</span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${title}, ${period}`}
        className="h-44 w-full"
      >
        <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="currentColor" className="text-border" />
        <polyline points={line} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent" />
        {coords.map((point) => (
          <circle key={point.label} cx={point.x} cy={point.y} r="3" className="fill-accent" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-caption text-faint">
        <span>{points[0]?.label}</span>
        <span>{format(values[values.length - 1] ?? 0)}</span>
        <span>{points[points.length - 1]?.label}</span>
      </div>
    </section>
  );
}

export interface TableColumn<Row> {
  key: string;
  header: string;
  numeric?: boolean;
  render: (row: Row) => React.ReactNode;
}

export function DataTable<Row extends { id: string }>({
  columns,
  rows,
  empty,
  onSelect,
}: {
  columns: Array<TableColumn<Row>>;
  rows: Row[];
  empty?: React.ReactNode;
  onSelect?: (row: Row) => void;
}) {
  if (rows.length === 0 && empty) return <>{empty}</>;
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-surface">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-surface-raised">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cx(
                  'px-4 py-2.5 text-micro font-semibold uppercase tracking-wider text-muted',
                  column.numeric && 'text-right',
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              onClick={onSelect ? () => onSelect(row) : undefined}
              className={cx(
                'border-b border-border last:border-0',
                onSelect && 'cursor-pointer hover:bg-surface-raised',
              )}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cx(
                    'px-4 py-3 text-sm text-fg',
                    column.numeric && 'text-right [font-variant-numeric:tabular-nums]',
                  )}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Feed({
  items,
}: {
  items: Array<{
    id: string;
    author: string;
    time: string;
    content: React.ReactNode;
    actions?: React.ReactNode;
  }>;
}) {
  return (
    <ul className="divide-y divide-border rounded-card border border-border bg-surface">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-2 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-semibold text-fg">{item.author}</span>
            <time className="text-caption text-faint">{item.time}</time>
          </div>
          <div className="text-sm leading-relaxed text-muted">{item.content}</div>
          {item.actions && <div className="flex items-center gap-2">{item.actions}</div>}
        </li>
      ))}
    </ul>
  );
}

export function DetailHeader({
  title,
  status,
  meta,
  actions,
  onBack,
}: {
  title: string;
  status?: React.ReactNode;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  onBack?: () => void;
}) {
  return (
    <header className="flex flex-col gap-3 border-b border-border pb-4">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex w-fit items-center gap-1 text-caption text-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronLeft size={14} /> Back
        </button>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-title text-fg">{title}</h1>
            {status}
          </div>
          {meta && <div className="mt-1 text-caption text-muted">{meta}</div>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}

export function DetailBody({
  sections,
}: {
  sections: Array<{ title: string; content: React.ReactNode }>;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      {sections.map((section) => (
        <section key={section.title} className="min-w-0">
          <h2 className="mb-2 text-sm font-semibold text-fg">{section.title}</h2>
          <div className="text-sm leading-relaxed text-muted">{section.content}</div>
        </section>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Forms + commerce                                                    */
/* ------------------------------------------------------------------ */

export interface FormField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  required?: boolean;
  error?: string;
  hint?: string;
}

export function Form({
  fields,
  submitLabel,
  onSubmit,
  error,
  footer,
  columns = 1,
}: {
  fields: FormField[];
  submitLabel: string;
  onSubmit: (values: Record<string, string>) => void | Promise<void>;
  error?: string;
  footer?: React.ReactNode;
  columns?: 1 | 2;
}) {
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [pending, setPending] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  return (
    <form
      noValidate
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setFormError(null);
        try {
          await onSubmit(values);
        } catch (cause) {
          setFormError(cause instanceof Error ? cause.message : 'Something went wrong. Try again.');
        } finally {
          setPending(false);
        }
      }}
      className={cx('flex flex-col gap-4', columns === 2 && 'sm:grid sm:grid-cols-2')}
    >
      {fields.map((field) => (
        <Input
          key={field.name}
          label={field.label}
          name={field.name}
          type={field.type ?? 'text'}
          placeholder={field.placeholder}
          required={field.required}
          error={field.error}
          value={values[field.name] ?? ''}
          onChange={(event) =>
            setValues((current) => ({ ...current, [field.name]: event.target.value }))
          }
        />
      ))}
      {(error || formError) && (
        <p role="alert" className="text-caption text-error">
          {formError ?? error}
        </p>
      )}
      <div className="flex items-center gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? 'Saving…' : submitLabel}
        </Button>
        {footer}
      </div>
    </form>
  );
}

export function CheckoutSummary({
  items,
  fees = [],
  total,
  payLabel = 'Pay',
  onPay,
  pending = false,
}: {
  items: Array<{ label: string; amount: string }>;
  fees?: Array<{ label: string; amount: string }>;
  total: string;
  payLabel?: string;
  onPay: () => void;
  pending?: boolean;
}) {
  return (
    <aside className="rounded-card border border-border bg-surface p-4">
      <h2 className="text-sm font-semibold text-fg">Order summary</h2>
      <dl className="mt-3 divide-y divide-border">
        {items.map((item) => (
          <div key={item.label} className="flex justify-between gap-3 py-2 text-sm">
            <dt className="text-muted">{item.label}</dt>
            <dd className="text-fg [font-variant-numeric:tabular-nums]">{item.amount}</dd>
          </div>
        ))}
        {fees.map((fee) => (
          <div key={fee.label} className="flex justify-between gap-3 py-2 text-caption">
            <dt className="text-muted">{fee.label}</dt>
            <dd className="text-muted [font-variant-numeric:tabular-nums]">{fee.amount}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
        <span className="text-sm font-semibold text-fg">Total</span>
        <span className="font-display text-title text-fg [font-variant-numeric:tabular-nums]">{total}</span>
      </div>
      <Button type="button" onClick={onPay} disabled={pending} className="mt-4 w-full">
        {pending ? 'Processing…' : payLabel}
      </Button>
    </aside>
  );
}

export function PricingTable({
  plans,
  recommended,
}: {
  plans: Array<{
    id: string;
    name: string;
    price: string;
    period?: string;
    description?: string;
    features: string[];
    cta: React.ReactNode;
  }>;
  recommended?: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((plan) => {
        const isRecommended = plan.id === recommended;
        return (
          <section
            key={plan.id}
            className={cx(
              'flex flex-col gap-3 rounded-card border bg-surface p-5',
              isRecommended ? 'border-accent shadow-sm' : 'border-border',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-fg">{plan.name}</h3>
              {isRecommended && (
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-micro font-semibold text-accent">
                  Recommended
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-title text-fg [font-variant-numeric:tabular-nums]">{plan.price}</span>
              {plan.period && <span className="text-caption text-muted">/ {plan.period}</span>}
            </div>
            {plan.description && <p className="text-caption text-muted">{plan.description}</p>}
            <ul className="flex flex-1 flex-col gap-1.5 text-caption text-muted">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span aria-hidden className="text-success">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            {plan.cta}
          </section>
        );
      })}
    </div>
  );
}

export function FeatureGrid({
  items,
}: {
  items: Array<{ id: string; icon?: React.ReactNode; title: string; body: string }>;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <section key={item.id} className="rounded-card border border-border bg-surface p-5">
          {item.icon && <div className="mb-3 text-accent">{item.icon}</div>}
          <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
          <p className="mt-1 text-caption leading-relaxed text-muted">{item.body}</p>
        </section>
      ))}
    </div>
  );
}

export function Testimonials({
  items,
}: {
  items: Array<{ id: string; quote: string; name: string; role?: string }>;
}) {
  if (items.length === 0) {
    return <EmptyState title="No proof yet" hint="Add a real customer quote when one exists." />;
  }
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <figure key={item.id} className="rounded-card border border-border bg-surface p-5">
          <blockquote className="text-sm leading-relaxed text-fg">“{item.quote}”</blockquote>
          <figcaption className="mt-3 text-caption text-muted">
            <span className="font-medium text-fg">{item.name}</span>
            {item.role && <span> · {item.role}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Time, location, work                                                */
/* ------------------------------------------------------------------ */

export function Calendar({
  monthLabel,
  days,
  selected,
  onSelect,
  onPrev,
  onNext,
}: {
  monthLabel: string;
  days: Array<{ date: string; label: string; events?: number }>;
  selected?: string;
  onSelect?: (date: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  return (
    <section className="rounded-card border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-fg">{monthLabel}</h2>
        <div className="flex gap-1">
          <Button type="button" variant="ghost" size="icon" aria-label="Previous month" onClick={onPrev}>
            <ChevronLeft size={16} />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Next month" onClick={onNext}>
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const active = day.date === selected;
          return (
            <button
              key={day.date}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect?.(day.date)}
              className={cx(
                'flex min-h-16 flex-col items-start gap-1 rounded-control border p-2 text-left text-caption transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                active ? 'border-accent bg-accent-soft text-accent' : 'border-border text-muted hover:text-fg',
              )}
            >
              <span className="font-medium">{day.label}</span>
              {day.events ? <span className="text-micro text-faint">{day.events} events</span> : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function MapPanel({
  title,
  map,
  list,
}: {
  title: string;
  map: React.ReactNode;
  list: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="min-h-64 overflow-hidden rounded-card border border-border bg-surface-raised">
        <div className="border-b border-border px-4 py-2 text-caption font-medium text-muted">{title}</div>
        {map}
      </div>
      <div className="min-w-0">{list}</div>
    </section>
  );
}

export function Kanban({
  columns,
  onMove,
}: {
  columns: Array<{
    id: string;
    title: string;
    cards: Array<{ id: string; title: string; meta?: string }>;
  }>;
  onMove?: (cardId: string, toColumn: string) => void;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {columns.map((column) => (
        <section key={column.id} className="flex w-72 shrink-0 flex-col gap-2 rounded-card border border-border bg-surface p-3">
          <div className="flex items-center justify-between">
            <h2 className="text-caption font-semibold uppercase tracking-wider text-muted">{column.title}</h2>
            <span className="text-micro text-faint">{column.cards.length}</span>
          </div>
          {column.cards.map((card) => (
            <article key={card.id} className="rounded-control border border-border bg-surface-raised p-3">
              <p className="text-sm font-medium text-fg">{card.title}</p>
              {card.meta && <p className="mt-1 text-caption text-muted">{card.meta}</p>}
              {onMove && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {columns
                    .filter((target) => target.id !== column.id)
                    .map((target) => (
                      <button
                        key={target.id}
                        type="button"
                        onClick={() => onMove(card.id, target.id)}
                        className="rounded-full border border-border px-2 py-0.5 text-micro text-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        Move to {target.title}
                      </button>
                    ))}
                </div>
              )}
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}

export function ActivityFeed({
  items,
}: {
  items: Array<{ id: string; actor: string; action: string; time: string; href?: string }>;
}) {
  return (
    <ol className="relative flex flex-col gap-4 border-l border-border pl-4">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span aria-hidden className="absolute -left-[21px] top-1.5 size-2 rounded-full bg-accent" />
          <p className="text-sm text-fg">
            <span className="font-medium">{item.actor}</span> {item.action}
          </p>
          <time className="text-caption text-faint" title={item.time}>
            {item.time}
          </time>
          {item.href && (
            <a href={item.href} className="ml-2 text-caption text-accent underline-offset-2 hover:underline">
              Open
            </a>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Footer({
  brand,
  columns,
  legal,
}: {
  brand: React.ReactNode;
  columns: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
  legal?: string;
}) {
  return (
    <footer className="mt-10 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="text-sm font-semibold text-fg">{brand}</div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2">
            <h2 className="text-micro font-semibold uppercase tracking-wider text-faint">{column.title}</h2>
            {column.links.map((link) => (
              <a key={link.href} href={link.href} className="text-caption text-muted hover:text-fg">
                {link.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      {legal && <div className="border-t border-border px-4 py-4 text-caption text-faint">{legal}</div>}
    </footer>
  );
}
