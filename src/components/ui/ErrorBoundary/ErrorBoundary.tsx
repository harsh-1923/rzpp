import { Component, type ErrorInfo, type ReactNode } from 'react'

export interface ErrorBoundaryProps {
  children: ReactNode
  /** Optional custom fallback. Receives the caught error so it can display details. */
  fallback?: (error: Error) => ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

/**
 * Catches render-time errors in its subtree and displays a recoverable fallback
 * instead of white-screening the app. Logs the component stack so the error is
 * observable in the console even when the UI stays intact.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  private handleReset = () => {
    this.setState({ error: null })
  }

  override render() {
    const { error } = this.state
    if (!error) return this.props.children

    if (this.props.fallback) return this.props.fallback(error)

    return (
      <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Something went wrong
        </h2>
        <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
          {error.message}
        </p>
        <button
          type="button"
          onClick={this.handleReset}
          className="inline-flex h-10 items-center justify-center rounded-md bg-sky-600 px-4 text-sm font-medium text-white transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    )
  }
}
