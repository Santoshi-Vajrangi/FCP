import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './components/Landing';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Refunds from './components/Refunds';
import TenantSettings from './components/TenantSettings';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import LoadingOverlay from './components/LoadingOverlay';
import ProtectedRoute from './components/ProtectedRoute';

function AppShell() {
  const { store } = useAuth();
  const [nav, setNav] = useState('dashboard');
  return (
    <div className="app-shell">
      <Sidebar value={nav} onChange={setNav} />
      <div className="content">
        <Topbar />
        <div className="container">
          {nav === 'dashboard' && <Dashboard />}
          {nav === 'transactions' && <Transactions />}
          {nav === 'refunds' && <Refunds />}
          {nav === 'settings' && <TenantSettings tenant={ store.tenants.find(t=>t.id === (store?.tenants?.[0]?.id)) } />}
        </div>
      </div>
      <LoadingOverlay />
    </div>
  );
}

export default function App(){
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={
              <ProtectedRoute><AppShell /></ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}


