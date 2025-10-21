 import axios from 'axios';
import { loadStore, saveStore } from './mockStore';

const BASE = process.env.REACT_APP_API_BASE_URL || '';
const usingBackend = Boolean(BASE);
const client = axios.create({ baseURL: BASE, headers: { 'Content-Type': 'application/json' }, withCredentials: true });

async function safeRequest(fn) {
  try { return await fn(); } catch (e) { console.error('API error', e); throw e; }
}

export const api = {
  login: (body) => usingBackend ? safeRequest(() => client.post('/login', body).then(r => r.data)) : new Promise((res) => {
    const store = loadStore();
    const user = store.users.find(u => u.id === body.username && u.password === body.password);
    if (!user) return res({ ok: false, reason: 'Invalid credentials' });
    res({ ok: true, user });
  }),

  getTenants: () => usingBackend ? safeRequest(() => client.get('/tenants').then(r => r.data)) : Promise.resolve(loadStore().tenants),
  createTenant: (body) => usingBackend ? safeRequest(() => client.post('/tenants', body).then(r => r.data)) : new Promise((res) => {
    const store = loadStore(); store.tenants.push(body); saveStore(store); res(body);
  }),

  getTransactions: (tenantId, { page = 0, pageSize = 10, filters = {} } = {}) => {
    if (usingBackend) return safeRequest(() => client.get(`/transactions`, { params: { tenantId, page, pageSize, ...filters } }).then(r => r.data));
    const store = loadStore();
    let txs = store.transactions.filter(t => t.tenantId === tenantId);
    if (filters.type) txs = txs.filter(t => t.type === filters.type);
    if (filters.status) txs = txs.filter(t => t.status === filters.status);
    if (filters.q) txs = txs.filter(t => t.id.includes(filters.q));
    const total = txs.length;
    const paged = txs.slice(page * pageSize, (page+1) * pageSize);
    return Promise.resolve({ items: paged, total });
  },

  createTransaction: (body) => usingBackend ? safeRequest(() => client.post('/transactions', body).then(r => r.data)) : new Promise((res) => {
    const store = loadStore(); const tx = { id: `tx-${Date.now()}`, ...body }; store.transactions.unshift(tx); saveStore(store); res(tx);
  }),

  getRefunds: (tenantId, { page = 0, pageSize = 10, filters = {} } = {}) => {
    if (usingBackend) return safeRequest(() => client.get('/refunds', { params: { tenantId, page, pageSize, ...filters } }).then(r => r.data));
    const store = loadStore(); let refunds = (store.refunds || []).filter(r => r.tenantId === tenantId);
    if (filters.q) refunds = refunds.filter(r => r.id.includes(filters.q));
    const total = refunds.length; const items = refunds.slice(page * pageSize, (page+1) * pageSize);
    return Promise.resolve({ items, total });
  },

  createRefund: (body) => usingBackend ? safeRequest(() => client.post('/refunds', body).then(r => r.data)) : new Promise((res) => {
    const store = loadStore(); const refund = { id: `r-${Date.now()}`, ...body, status: 'succeeded', date: new Date().toISOString().slice(0,10) };
    store.refunds = [refund, ...(store.refunds||[])];
    store.transactions.unshift({ id: `tx-${Date.now()+1}`, tenantId: body.tenantId, type: 'refund', amount: -Math.abs(body.amount), currency: store.tenants.find(t=>t.id===body.tenantId)?.currency || 'USD', status: 'succeeded', date: refund.date, linkedTo: body.transactionId });
    saveStore(store); res(refund);
  }),

  updateTenantSettings: (id, body) => usingBackend ? safeRequest(() => client.put(`/tenants/${id}/settings`, body).then(r=>r.data)) : new Promise((res)=>{
    const store = loadStore(); store.tenants = store.tenants.map(t=>t.id===id?{...t,...body}:t); saveStore(store); res({ ok: true });
  }),
};
