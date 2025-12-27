import React, { useEffect, useState } from 'react'


// Client-only wrapper that ensures the ConversationalAgent component only renders on the client
const ClientOnlyConversationalAgent = () => {
  const [isClient, setIsClient] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || hasError) {
    // Return null on the server side or if there's an error
    return null;
  }

  // Safely render the ConversationalAgent component only on the client side
  return (
    <React.Suspense fallback={null}>
      <ErrorBoundary fallback={null}>
        <ConversationalAgentLoader />
      </ErrorBoundary>
    </React.Suspense>
  );
};

// Separate component to handle the dynamic import
const ConversationalAgentLoader = () => {
  const ConversationalAgent = React.lazy(() => import('./ConversationalAgent'));
  return <ConversationalAgent />;
};

// Simple ErrorBoundary component to catch errors
class ErrorBoundary extends React.Component<{ fallback: React.ReactNode, children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { fallback: React.ReactNode, children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ConversationalAgent error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

export default ClientOnlyConversationalAgent;