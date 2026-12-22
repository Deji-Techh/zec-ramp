import { useMemo } from 'react';
import { useLocation } from 'react-router';

export type CaideScenario = 'loading' | 'empty' | 'error' | 'offline' | 'success' | 'sheet';

/**
 * Dev-only scenario override. The review harness opens ?caide_state=empty
 * (or ?caide_state=loading) to inspect a declared state. Screens should use it
 * as a deterministic override before their real data state.
 */
export function useScenarioState(): CaideScenario | null {
  const location = useLocation();
  return useMemo(() => {
    if (!import.meta.env.DEV) return null;
    const search = new URLSearchParams(location.search);
    const hashQuery = location.hash.includes('?') ? location.hash.split('?')[1] ?? '' : '';
    const value = search.get('caide_state') ?? new URLSearchParams(hashQuery).get('caide_state');
    return value === 'loading' || value === 'empty' || value === 'error' || value === 'offline' || value === 'success' || value === 'sheet'
      ? value
      : null;
  }, [location.search, location.hash]);
}
