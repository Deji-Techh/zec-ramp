import React from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { Button } from './Button.tsx';

export interface NavItem {
  label: string;
  to: string;
}

/**
 * Responsive app shell: sidebar on desktop, top bar with a drawer on mobile.
 * Web navigation is never a bottom tab bar.
 */
export function AppShell({
  nav,
  children,
  footer,
}: {
  nav: NavItem[];
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const location = useLocation();
  const isActive = (to: string) => location.pathname === to;

  const links = (
    <nav className="flex flex-col gap-1" aria-label="Primary">
      {nav.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onClick={() => setOpen(false)}
          className={`rounded-control px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive(item.to) ? 'bg-surface-raised font-medium text-fg' : 'text-muted hover:bg-surface-raised hover:text-fg'}`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden border-r border-border bg-surface px-3 py-4 lg:flex lg:flex-col lg:justify-between">
        <div>{links}</div>
        {footer && <div className="mt-4">{footer}</div>}
      </aside>
      <div className="flex min-h-screen flex-col">
        <header className="flex items-center justify-between border-b border-border px-4 py-3 lg:hidden">
          <span className="font-display text-sm font-semibold text-fg">Menu</span>
          <Button variant="ghost" size="icon" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </Button>
        </header>
        {open && (
          <div className="border-b border-border bg-surface px-3 py-3 lg:hidden">
            {links}
          </div>
        )}
        <main className="min-w-0 flex-1 px-4 py-2 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
