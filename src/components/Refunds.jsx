 import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, TablePagination } from '@mui/material';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';

export default function Refunds() {
  const { store, currentTenantId } = useAuth();
  const [page, setPage] = useState(0); const [pageSize, setPageSize] = useState(10);
  const [items, setItems] = useState([]); const [total, setTotal] = useState(0);

  useEffect(()=>{
    const all = (store.refunds||[]).filter(r=>r.tenantId===currentTenantId);
    setTotal(all.length); setItems(all.slice(page*pageSize, (page+1)*pageSize));
  }, [store, currentTenantId, page, pageSize]);

  const exportCSV = () => { const csv = Papa.unparse(items); const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' }); saveAs(blob, 'refunds.csv'); };

  return (
    <div>
      <div style={{ marginBottom:10 }}><Button className="btn" onClick={exportCSV}>Export CSV</Button></div>
      <table className="table card">
        <thead><tr><th>ID</th><th>Transaction</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>{items.map(r=>(
          <tr key={r.id}><td>{r.id}</td><td>{r.transactionId}</td><td>{r.amount}</td><td>{r.status}</td><td>{r.date}</td></tr>
        ))}</tbody>
      </table>
      <TablePagination component="div" count={total} page={page} onPageChange={(e,newP)=>setPage(newP)} rowsPerPage={pageSize} onRowsPerPageChange={(e)=>{ setPageSize(parseInt(e.target.value,10)); setPage(0); }} />
    </div>
  );
}

