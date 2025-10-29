import React from 'react';

export default function Sidebar({ value, onChange }) {
  const items = [
    { key:'dashboard', label:'Dashboard' },
    { key:'transactions', label:'Transactions' },
    { key:'refunds', label:'Refunds' },
    { key:'settings', label:'Settings' },
  ];
  return (
    <div className="sidebar">
      <div className="brand">
        <div className="logo-circle">MP</div>
        <div>
          <div className="brand-title">Multi-Tenant</div>
          <div style={{ fontSize:12, color:'#6b7280' }}>Payment Portal</div>
        </div>
      </div>

      <div className="nav">
        {items.map(it => (
          <div key={it.key} className={`nav-item ${value===it.key ? 'active':''}`} onClick={()=>onChange(it.key)}>
            <div style={{ fontWeight:600 }}>{it.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

