 
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button, TextField } from '@mui/material';

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(null);

  const tryLogin = async () => {
    const res = await login(username, password);
    if (!res.ok) setErr(res.reason);
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', marginTop:80 }}>
      <div style={{ width:420 }}>
        <div className="card glass" style={{ marginBottom:16 }}>
          <h3 style={{ margin:0 }}>Sign in</h3>
          <div className="muted" style={{ marginBottom:12 }}>Use demo credentials: admin/admin, music-user/music, pictures-user/pic</div>
          <TextField label="Username" fullWidth value={username} onChange={(e)=>setUsername(e.target.value)} sx={{ mb:1 }} />
          <TextField label="Password" fullWidth type="password" value={password} onChange={(e)=>setPassword(e.target.value)} sx={{ mb:1 }} />
          {err && <div style={{ color:'red', marginBottom:8 }}>{err}</div>}
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn" onClick={tryLogin}>Login</button>
            <button className="btn" onClick={()=>{ setUsername('admin'); setPassword('admin'); }}>Auto Admin</button>
          </div>
        </div>
      </div>
    </div>
  );
}
