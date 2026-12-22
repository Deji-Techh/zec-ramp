import React from 'react';

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error): void {
    console.error('[app] render fault', error);
  }

  render(): React.ReactNode {
    if (this.state.error) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
          <h1 className="text-xl font-semibold text-fg mb-2">Something went wrong</h1>
          <p className="text-muted text-sm">Reload the preview to try again.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
