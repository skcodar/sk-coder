import React, { useState } from 'react';
import SiteHeader from './components/layout/SiteHeader';
import Toast from './components/common/Toast';
import useToast from './hooks/useToast';
import HomePage from './pages/HomePage';

export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const { message, notify } = useToast();

  return (
    <div className="app-shell">
      <SiteHeader activeNav={activeNav} onNavigate={setActiveNav} />
      <HomePage activeNav={activeNav} onNotify={notify} />
      <Toast message={message} />
    </div>
  );
}
