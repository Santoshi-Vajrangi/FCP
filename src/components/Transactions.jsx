 
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, TextField, MenuItem, Select, FormControl, InputLabel, TablePagination } from '@mui/material';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';

export default function Transactions() {
  const { store, currentTenantId, addTransaction, createRefund } = useAuth();
  const [filters, setFilters] = useState({ q:'', status:'' });
  const [page, setPage] = useState(0); const [pageSize, setPageSize] = useState(10);
  const [items, setItems] = useState([]); const [total, setTotal] = useState(0);

  useEffect(()=>{
    const all = store.transactions.filter(t=>t.tenantId===currentTenantId && t.type==='payment');
    let filtered = all;
    if (filters.q) filtered = filtered.filter(t=>t.id.includes(filters.q));
    if (filters.status) filtered = filtered.filter(t=>t.status===filters.status);
    setTotal(filtered.length);
    setItems(filtered.slice(page*pageSize, (page+1)*pageSize));
  }, [store, currentTenantId, filters, page, pageSize]);

  const createTest = async ()=> {
    await addTransaction({ tenantId: currentTenantId, type:'payment', amount: Math.round(Math.random()*10000)/100, currency: store.tenants.find(t=>t.id===currentTenantId)?.currency || 'USD', status:'succeeded', date: new Date().toISOString().slice(0,10) });
  };

  const handleRefund = async (tx) => { await createRefund({ transactionId: tx.id, tenantId: tx.tenantId, amount: tx.amount }); };

  const exportCSV = () => {
    const csv = Papa.unparse(items);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'transactions.csv');
  };

  return (
    <div>
      <div style={{ display:'flex', gap:8, marginBottom:10 }}>
        <Button className="btn" onClick={createTest}>Create Test Payment</Button>
        <Button className="btn" onClick={exportCSV}>Export CSV</Button>
        <TextField placeholder="Search by id" size="small" value={filters.q} onChange={(e)=>setFilters(f=>({...f,q:e.target.value}))} />
        <FormControl size="small">
          <InputLabel>Status</InputLabel>
          <Select value={filters.status} label="Status" onChange={(e)=>setFilters(f=>({...f,status:e.target.value}))} sx={{ minWidth:120 }}>
            <MenuItem value="">All</MenuItem><MenuItem value="succeeded">Succeeded</MenuItem><MenuItem value="pending">Pending</MenuItem>
          </Select>
        </FormControl>
      </div>

      <table className="table card">
        <thead><tr><th>ID</th><th>Amount</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(t=>(
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.amount} {t.currency}</td>
              <td>{t.status}</td>
              <td>{t.date}</td>
              <td><button className="btn" disabled={t.status!=='succeeded'} onClick={()=>handleRefund(t)}>Refund</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <TablePagination component="div" count={total} page={page} onPageChange={(e,newP)=>setPage(newP)} rowsPerPage={pageSize} onRowsPerPageChange={(e)=>{ setPageSize(parseInt(e.target.value,10)); setPage(0); }} />
    </div>
  );
}
