import React from 'react';
import { HashRouter, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import Layout from './components/Layout.tsx';
import Home from './pages/Home.tsx';
import NotFound from './pages/NotFound.tsx';
import { useThemeStore } from './store/theme.ts';

const queryClient = new QueryClient();

function ThemeClass() {
  const mode = useThemeStore((s) => s.mode);
  React.useEffect(() => {
    document.documentElement.classList.toggle('light', mode === 'light');
    document.documentElement.classList.toggle('dark', mode !== 'light');
  }, [mode]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeClass />
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home appName="zec-ramp" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
