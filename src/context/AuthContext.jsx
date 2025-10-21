 import React, { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../services/api';
import { loadStore, saveStore } from '../services/mockStore';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // load once
  const [localStore, setLocalStore] = useState(() => {
    try { return loadStore(); } catch (e) { return { tenants: [], users: [], transactions: [], refunds: [] }; }
  });

  // routing / UI state
  const [route, setRoute] = useState('splash'); // 'splash' | 'login' | 'dashboard' | 'admin' | ...
  const [currentUser, setCurrentUser] = useState(null);
  const [currentTenantId, setCurrentTenantId] = useState(null);
  const [loading, setLoading] = useState(false);

  // helper to update state immutably and persist synchronously
  const updateAndPersist = useCallback((updater) => {
    setLocalStore(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try { saveStore(next); } catch (e) { console.error('Failed to persist store', e); }
      return next;
    });
  }, []);

  // login
  const login = useCallback(async (username, password) => {
    setLoading(true);
    try {
      const res = await api.login({ username, password });
      setLoading(false);

      // api.login returns either { ok:false, reason } or { ok:true, user } (mock) or a user object
      const user = res?.user ?? (res?.ok ? res.user : null) ?? (res?.id ? res : null);

      if (!user) {
        return { ok: false, reason: res?.reason || 'Invalid credentials' };
      }

      setCurrentUser(user);
      if (user.role === 'admin') {
        setRoute('admin');
        return { ok: true, user };
      }

      // tenant user
      setCurrentTenantId(user.tenantId);
      setRoute('dashboard');
      return { ok: true, user };
    } catch (e) {
      setLoading(false);
      return { ok: false, reason: e?.message || 'Login failed' };
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setCurrentTenantId(null);
    setRoute('login');
  }, []);

  const fetchTenants = useCallback(async () => {
    try {
      const tenants = await api.getTenants();
      // sync local store (persist)
      updateAndPersist(prev => ({ ...prev, tenants }));
      return tenants;
    } catch (e) {
      // fallback to local copy
      return localStore.tenants;
    }
  }, [localStore.tenants, updateAndPersist]);

  const addTenant = useCallback(async (tenant) => {
    try {
      const r = await api.createTenant(tenant);
      updateAndPersist(prev => ({ ...prev, tenants: [...(prev.tenants || []), r] }));
      return r;
    } catch (e) {
      // fallback - persist the supplied tenant
      updateAndPersist(prev => ({ ...prev, tenants: [...(prev.tenants || []), tenant] }));
      return tenant;
    }
  }, [updateAndPersist]);

  const updateTenant = useCallback(async (id, patch) => {
    try {
      await api.updateTenantSettings(id, patch);
      updateAndPersist(prev => ({ ...prev, tenants: prev.tenants.map(t => t.id === id ? { ...t, ...patch } : t) }));
    } catch (e) {
      // still apply locally
      updateAndPersist(prev => ({ ...prev, tenants: prev.tenants.map(t => t.id === id ? { ...t, ...patch } : t) }));
    }
  }, [updateAndPersist]);

  const addTransaction = useCallback(async (tx) => {
    try {
      const r = await api.createTransaction(tx);
      updateAndPersist(prev => ({ ...prev, transactions: [r, ...(prev.transactions || [])] }));
      return r;
    } catch (e) {
      const local = { id: `tx-${Date.now()}`, ...tx };
      updateAndPersist(prev => ({ ...prev, transactions: [local, ...(prev.transactions || [])] }));
      return local;
    }
  }, [updateAndPersist]);

  const createRefund = useCallback(async ({ transactionId, tenantId, amount }) => {
    try {
      const r = await api.createRefund({ transactionId, tenantId, amount });
      // api.createRefund mock already creates a linked transaction; we will mirror those changes
      updateAndPersist(prev => {
        const refunds = [r, ...(prev.refunds || [])];
        // try to keep transactions as earlier behavior in services.api: new refund tx inserted at front
        const refundTx = { id: `tx-${Date.now()}`, tenantId, type: 'refund', amount: -Math.abs(amount), currency: (prev.tenants.find(t=>t.id===tenantId)?.currency || 'USD'), status: 'succeeded', date: r.date, linkedTo: transactionId };
        const transactions = [refundTx, ...(prev.transactions || [])];
        return { ...prev, refunds, transactions };
      });
      return r;
    } catch (e) {
      const refund = { id: `r-${Date.now()}`, tenantId, transactionId, amount, status: 'succeeded', date: new Date().toISOString().slice(0,10) };
      updateAndPersist(prev => {
        const refunds = [refund, ...(prev.refunds || [])];
        const refundTx = { id: `tx-${Date.now()+1}`, tenantId, type: 'refund', amount: -Math.abs(amount), currency: (prev.tenants.find(t=>t.id===tenantId)?.currency || 'USD'), status: 'succeeded', date: refund.date, linkedTo: transactionId };
        const transactions = [refundTx, ...(prev.transactions || [])];
        return { ...prev, refunds, transactions };
      });
      return refund;
    }
  }, [updateAndPersist]);

  const inviteUser = useCallback((payload) => {
    updateAndPersist(prev => ({ ...prev, users: [...(prev.users || []), { ...payload, role: 'tenant_user' }] }));
  }, [updateAndPersist]);

  return (
    <AuthContext.Provider value={{
      store: localStore,
      route,
      setRoute,
      currentUser,
      currentTenantId,
      setCurrentTenantId,
      login,
      logout,
      fetchTenants,
      addTenant,
      updateTenant,
      addTransaction,
      createRefund,
      inviteUser,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};