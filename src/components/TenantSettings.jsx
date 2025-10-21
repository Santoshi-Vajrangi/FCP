 import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, FormControl, InputLabel, Select, MenuItem, TextField } from '@mui/material';

export default function TenantSettings({ tenant }) {
  const { updateTenant } = useAuth();
  const [currency, setCurrency] = useState(tenant.currency);
  const [settlement, setSettlement] = useState(tenant.settlement_days);
  const [methods, setMethods] = useState(tenant.payment_methods || []);

  useEffect(()=>{ setCurrency(tenant.currency); setSettlement(tenant.settlement_days); setMethods(tenant.payment_methods || []); }, [tenant]);

  const save = () => updateTenant(tenant.id, { currency, settlement_days: settlement, payment_methods: methods });

  const toggle = (m) => setMethods(prev => prev.includes(m) ? prev.filter(x=>x!==m) : [...prev, m]);

  return (
    <div className="card">
      <div style={{ marginBottom:12, fontWeight:700 }}>Tenant Settings</div>
      <FormControl fullWidth sx={{ mb:1 }}>
        <InputLabel>Currency</InputLabel>
        <Select value={currency} label="Currency" onChange={(e)=>setCurrency(e.target.value)}>
          <MenuItem value='USD'>USD</MenuItem><MenuItem value='EUR'>EUR</MenuItem><MenuItem value='JPY'>JPY</MenuItem>
        </Select>
      </FormControl>
      <TextField label="Settlement (days)" type="number" value={settlement} onChange={(e)=>setSettlement(Number(e.target.value))} sx={{ mb:2 }} fullWidth />
      <div style={{ display:'flex', gap:8, marginBottom:12 }}>
        <button className={`btn`} onClick={()=>toggle('card')} style={{ background: methods.includes('card') ? 'var(--accent-gradient)':'#fff', color: methods.includes('card')?'#fff':'#0070D1' }}>Card</button>
        <button className={`btn`} onClick={()=>toggle('paypal')} style={{ background: methods.includes('paypal') ? 'var(--accent-gradient)':'#fff', color: methods.includes('paypal')?'#fff':'#0070D1' }}>PayPal</button>
      </div>
      <Button variant="contained" onClick={save}>Save</Button>
    </div>
  );
}