import { Component, type ReactNode } from "react"

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="m-4 rounded-lg border border-destructive bg-destructive/10 p-4">
          <h2 className="mb-2 text-sm font-bold text-destructive">Something went wrong</h2>
          <pre className="whitespace-pre-wrap break-words text-xs text-destructive">
            {this.state.error?.message}
          </pre>
          <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap break-words text-xs text-destructive/70">
            {this.state.error?.stack}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-3 rounded border border-destructive bg-destructive/10 px-3 py-1 text-xs text-destructive hover:bg-destructive/20"
          >
            Try Again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
