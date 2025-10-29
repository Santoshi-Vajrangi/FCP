 import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Paper } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function StatCard({ title, value }) {
  return (
    <div className="card glass">
      <div className="small" style={{ color:'#6b7280' }}>{title}</div>
      <div style={{ fontSize:20, fontWeight:700, color:'#062B46' }}>{value}</div>
    </div>
  );
}

export default function Dashboard() {
  const { store, currentTenantId } = useAuth();
  const txs = store.transactions.filter(t=>t.tenantId===currentTenantId && t.type==='payment');
  const refunds = (store.refunds||[]).filter(r=>r.tenantId===currentTenantId);
  const total = txs.reduce((s,t)=>s+t.amount,0);
  const refundTotal = refunds.reduce((s,r)=>s+r.amount,0);

  const [chartData, setChartData] = useState([]);
 
  useEffect(() => {
  if (!txs.length) return;
  const days = 7;
  const arr = Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    const key = d.toISOString().slice(0, 10);
    const sum = txs.filter(t => t.date === key).reduce((s, t) => s + t.amount, 0);
    return { date: key.slice(5), amount: sum };
  });
  setChartData(arr);
}, [JSON.stringify(txs.map(t => ({ id: t.id, amount: t.amount, date: t.date })))]);






  const pieData = useMemo(()=>[{ name:'Payments', value: txs.length }, { name:'Refunds', value: refunds.length }], [txs.length, refunds.length]);
  const COLORS = ['#0070D1', '#00A2E8'];

  return (
    <div>
      <div style={{ marginBottom:16, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <h2 className="h4">Welcome back</h2>
          <div className="muted">Here’s your latest transaction overview</div>
        </div>
      </div>

      <div className="summary-grid">
        <StatCard title="Total Payments" value={`${total.toFixed(2)}`} />
        <StatCard title="Refunds" value={`${refundTotal.toFixed(2)}`} />
        <StatCard title="Transactions" value={txs.length} />
        <StatCard title="Active Currencies" value={[...new Set(txs.map(t=>t.currency))].join(', ') || '-' } />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16 }}>
        <Paper className="card" style={{ padding:12 }}>
          <div style={{ fontWeight:700, marginBottom:8 }}>Payments Trend (last 7 days)</div>
          <div style={{ height:220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}><XAxis dataKey="date"/><YAxis/><Tooltip/><Bar dataKey="amount" fill="#0070D1"/></BarChart>
            </ResponsiveContainer>
          </div>
        </Paper>

        <Paper className="card" style={{ padding:12 }}>
          <div style={{ fontWeight:700, marginBottom:8 }}>Refunds vs Payments</div>
          <div style={{ height:220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>{pieData.map((e,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}</Pie></PieChart>
            </ResponsiveContainer>
          </div>
        </Paper>
      </div>
    </div>
  );
}
