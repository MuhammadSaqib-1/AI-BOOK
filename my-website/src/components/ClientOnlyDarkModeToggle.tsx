import React, { useEffect, useState } from 'react';

// Client-only wrapper that ensures the ClientDarkModeToggle component only renders on the client
const ClientOnlyDarkModeToggle = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Return null on the server side or during initial render
    return null;
  }

  // Render the ClientDarkModeToggle component only on the client side
  const ClientDarkModeToggle = React.lazy(() => import('./ClientDarkModeToggle'));
  return (
    <React.Suspense fallback={null}>
      <ClientDarkModeToggle />
    </React.Suspense>
  );
};

export default ClientOnlyDarkModeToggle;