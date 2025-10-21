 
import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Refunds from './components/Refunds';
import TenantSettings from './components/TenantSettings';
import Login from './components/Login';
import Splash from './components/Splash';
import LoadingOverlay from './components/LoadingOverlay';
import './index.css';

function AppContent() {
  const { route, setRoute, store } = useAuth();
  const [nav, setNav] = useState('dashboard');

  // if route is 'splash' show splash component then go to login
  if (route === 'splash') {
    return <Splash onFinish={() => setRoute('login')} />;
  }
  if (route === 'login') return <Login />;

  return (
    <div className="app-shell">
      <Sidebar value={nav} onChange={setNav} />
      <div className="content">
        <Topbar />
        <div className="container">
          {nav === 'dashboard' && <Dashboard />}
          {nav === 'transactions' && <Transactions />}
          {nav === 'refunds' && <Refunds />}
          {nav === 'settings' && <TenantSettings tenant={store.tenants.find(t=>t.id === (store?.tenants?.[0]?.id))} />}
        </div>
      </div>
      <LoadingOverlay />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

