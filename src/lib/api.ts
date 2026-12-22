export interface ApiError extends Error {
  status: number;
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = import.meta.env.VITE_API_BASE_URL ?? '';
  const res = await fetch(`${base}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const err = new Error(`API ${res.status}: ${res.statusText}`) as ApiError;
    err.status = res.status;
    throw err;
  }
  return (await res.json()) as T;
}
