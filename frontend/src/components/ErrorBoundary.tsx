import { Component, type ErrorInfo, type ReactNode } from 'react'

import { ErrorState } from './ui/ErrorState'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/** Catches render-time errors anywhere in the tree and shows a fallback. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // In production this is where you'd report to an error-tracking service.
    console.error('Uncaught UI error:', error, info)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="container py-20">
          <ErrorState
            title="Application error"
            message="An unexpected error occurred. Please reload the page."
            onRetry={() => window.location.reload()}
          />
        </div>
      )
    }
    return this.props.children
  }
}
