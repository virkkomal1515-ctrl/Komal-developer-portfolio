import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  /** What to show instead of the crashed subtree. `reset` remounts the children. */
  fallback: (reset: () => void) => ReactNode;
  /** Runs before a reset, e.g. to clear the saved state that caused the crash. */
  onReset?: () => void;
  children: ReactNode;
}

/** Keeps one broken widget from blanking the whole page. */
class ErrorBoundary extends Component<Props, { failed: boolean; key: number }> {
  state = { failed: false, key: 0 };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Recovered from a render error', error, info.componentStack);
  }

  reset = () => {
    this.props.onReset?.();
    this.setState((s) => ({ failed: false, key: s.key + 1 }));
  };

  render() {
    if (this.state.failed) return this.props.fallback(this.reset);
    return <div key={this.state.key} style={{ display: 'contents' }}>{this.props.children}</div>;
  }
}

export default ErrorBoundary;
