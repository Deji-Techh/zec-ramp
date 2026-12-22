import React from 'react';

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function PageEnter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx('caide-page-enter', className)}>{children}</div>;
}

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx('caide-stagger', className)}>{children}</div>;
}

export function PressScale({
  children,
  className,
  soft = false,
}: {
  children: React.ReactNode;
  className?: string;
  soft?: boolean;
}) {
  return <div className={cx(soft ? 'caide-press-soft' : 'caide-press', className)}>{children}</div>;
}

export function AnimatedNumber({
  value,
  format = (next) => new Intl.NumberFormat().format(Math.round(next)),
  className,
}: {
  value: number;
  format?: (value: number) => string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = React.useState(value);
  const previous = React.useRef(value);
  React.useEffect(() => {
    if (reduced || previous.current === value) {
      previous.current = value;
      setDisplay(value);
      return;
    }
    const from = previous.current;
    const start = performance.now();
    const duration = 260;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else previous.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, value]);
  return <span className={cx('[font-variant-numeric:tabular-nums]', className)}>{format(display)}</span>;
}

export function SuccessCheck({ size = 18, label = 'Done' }: { size?: number; label?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={label} fill="none">
      <path
        d="M4 12.5 9.5 18 20 6.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="30"
        strokeDashoffset="30"
        style={{ animation: 'caide-check var(--motion-local) var(--motion-ease) forwards' }}
      />
    </svg>
  );
}
