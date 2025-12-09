
import React, { useState, useEffect } from 'react';
import CustomerApp from './components/CustomerApp';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  // Simple Hash Router logic
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0); // Reset scroll on route change
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Strict check: Only show admin if hash starts with #/admin
  if (route.startsWith('#/admin')) {
    return <AdminPanel />;
  }

  // Default to Customer App for empty hash or #/shop
  return <CustomerApp />;
};

export default App;
