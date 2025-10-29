import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Avatar, IconButton } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';

export default function Topbar() {
  const { currentUser, currentTenantId, store, logout } = useAuth();
  const tenant = store.tenants.find(t=>t.id===currentTenantId);

  return (
    <div className="topbar">
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div className="title">Sony Payment Portal</div>
        {tenant && <div className="tenant-name">{tenant.name}</div>}
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <IconButton size="small"><SettingsIcon sx={{ color:'#374151' }} /></IconButton>
        <Avatar sx={{ bgcolor:'#0070D1' }}>{(currentUser?.name||'U').slice(0,1)}</Avatar>
      </div>
    </div>
  );
}
