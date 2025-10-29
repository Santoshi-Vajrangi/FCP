import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { loadStore, saveStore } from '../services/mockStore';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [localStore, setLocalStore] = useState(() => loadStore());
  const [route, setRoute] = useState('landing'); // landing, login, dashboard
  const [currentUser, setCurrentUser] = useState(null);
  const [currentTenantId, setCurrentTenantId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => saveStore(localStore), [localStore]);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const res = await api.login({ username, password });
      setLoading(false);
      if (!res.ok && !res.user) return { ok:false, reason: res.reason || 'Login failed' };
      const user = res.user || res;
      setCurrentUser(user);
      if (user.role === 'admin') { setCurrentTenantId(null); setRoute('dashboard'); return { ok:true, user }; }
      setCurrentTenantId(user.tenantId); setRoute('dashboard'); return { ok:true, user };
    } catch (e) { setLoading(false); return { ok:false, reason: e.message }; }
  };

  const logout = () => { setCurrentUser(null); setCurrentTenantId(null); setRoute('landing'); };

  // CRUD operations that update localStore (and call API when configured)
  const fetchTenants = async () => { try { const tenants = await api.getTenants(); setLocalStore(prev => ({ ...prev, tenants })); return tenants; } catch (e) { return localStore.tenants; } };

  const addTenant = async (tenant) => { try { const r = await api.createTenant(tenant); setLocalStore(prev => ({ ...prev, tenants: [...prev.tenants, r] })); return r; } catch (e) { setLocalStore(prev => ({ ...prev, tenants: [...prev.tenants, tenant] })); return tenant; } };

  const updateTenant = async (id, patch) => { try { await api.updateTenantSettings(id, patch); setLocalStore(prev => ({ ...prev, tenants: prev.tenants.map(t=>t.id===id?{...t,...patch}:t) })); } catch (e) { setLocalStore(prev => ({ ...prev, tenants: prev.tenants.map(t=>t.id===id?{...t,...patch}:t) })); } };

  const addTransaction = async (tx) => { try { const r = await api.createTransaction(tx); setLocalStore(prev=>({ ...prev, transactions: [r, ...prev.transactions] })); return r; } catch (e) { const local = { id:`tx-${Date.now()}`, ...tx }; setLocalStore(prev=>({ ...prev, transactions: [local, ...prev.transactions] })); return local; } };

  const createRefund = async ({ transactionId, tenantId, amount }) => {
    try { const r = await api.createRefund({ transactionId, tenantId, amount }); setLocalStore(prev=>({ ...prev, refunds: [r, ...(prev.refunds||[])], transactions: [{ id: `tx-${Date.now()}`, tenantId, type:'refund', amount:-Math.abs(amount), currency: prev.tenants.find(t=>t.id===tenantId)?.currency||'USD', status:'succeeded', date: r.date, linkedTo: transactionId }, ...prev.transactions] })); return r; } catch (e) {
      const refund = { id: `r-${Date.now()}`, tenantId, transactionId, amount, status:'succeeded', date: new Date().toISOString().slice(0,10) };
      setLocalStore(prev=>({ ...prev, refunds: [refund, ...(prev.refunds||[])], transactions: [{ id:`tx-${Date.now()+1}`, tenantId, type:'refund', amount:-Math.abs(amount), currency: prev.tenants.find(t=>t.id===tenantId)?.currency||'USD', status:'succeeded', date: refund.date, linkedTo: transactionId }, ...prev.transactions] }));
      return refund;
    }
  };

  const inviteUser = (payload) => { setLocalStore(prev => ({ ...prev, users: [...prev.users, { ...payload, role:'tenant_user' }] })); };

  return (
    <AuthContext.Provider value={{ store: localStore, route, setRoute, currentUser, currentTenantId, setCurrentTenantId, login, logout, fetchTenants, addTenant, updateTenant, addTransaction, createRefund, inviteUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

