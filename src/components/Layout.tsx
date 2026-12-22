import React from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import ThemeToggle from './ThemeToggle.tsx';
import { PageEnter } from './ui/motion.tsx';

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const active = location.pathname === to || (to === '/' && location.pathname === '/');
  return (
    <Link
      to={to}
      className={`px-3 py-1.5 rounded-control text-sm ${active ? 'bg-surface-raised text-fg' : 'text-muted hover:text-fg'}`}
    >
      {children}
    </Link>
  );
}

export default function Layout() {
  const location = useLocation();
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-1">
            <NavLink to="/">Home</NavLink>
          </div>
          <ThemeToggle />
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4">
        <PageEnter key={location.pathname}>
          <Outlet />
        </PageEnter>
      </main>
    </div>
  );
}
