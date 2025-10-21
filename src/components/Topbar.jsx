 import React from 'react';
import { Box, Avatar, IconButton } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import SettingsIcon from '@mui/icons-material/Settings';

export default function Topbar() {
  const { logout, currentUser, currentTenantId, store } = useAuth();
  const tenant = store.tenants.find(t=>t.id===currentTenantId);

  return (
    <div className="topbar">
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ fontSize:18, fontWeight:700, color:'#062B46' }}>Multi-Tenant Payment Portal</div>
        {tenant && <div style={{ fontSize:14, color:'#0070D1', marginLeft:8 }}>{tenant.name}</div>}
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <IconButton size="small"><SettingsIcon sx={{ color:'#374151' }} /></IconButton>
        <Avatar sx={{ bgcolor:'#0070D1', width:36, height:36 }}>{(currentUser?.name||'U').slice(0,1)}</Avatar>
      </div>
    </div>
  );
}
