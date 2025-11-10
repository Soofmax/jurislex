import React, { ErrorInfo, ReactNode } from "react";
import { logger } from "./logger";

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Use logger; avoid leaking stack traces in production
    logger.error("React Error Boundary caught an error", error, {
      // Do not include componentStack in prod to reduce info disclosure
      stack: import.meta.env.PROD ? undefined : errorInfo?.componentStack,
    });
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="p-6 text-center">
          <h2 className="text-xl font-semibold">Une erreur est survenue.</h2>
          <p className="text-sm text-gray-600">Veuillez réessayer plus tard.</p>
        </div>
      );
    }

    return this.props.children;
  }
}