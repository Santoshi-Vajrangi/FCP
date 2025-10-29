
import React, { useState } from 'react';
import { TextField, FormControlLabel, Checkbox } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [err,setErr] = useState(null);
  const [remember,setRemember] = useState(false);

  const submit = async () => {
    setErr(null);
    const res = await login(username,password);
    if (!res.ok) setErr(res.reason || 'Login failed');
    else nav('/dashboard');
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'80vh' }}>
      <motion.div initial={{ scale:0.98, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.45 }} className="card glass" style={{ width:420 }}>
        <div style={{ marginBottom:12 }}>
          <h2 style={{ margin:0 }}>Welcome back</h2>
          <div style={{ color:'#6b7280', marginTop:6 }}>Sign in to access your tenant dashboard</div>
        </div>

        <div style={{ marginBottom:12 }}>
          <TextField label="Username" fullWidth value={username} onChange={(e)=>setUsername(e.target.value)} sx={{ mb:1 }} />
          <TextField label="Password" fullWidth type="password" value={password} onChange={(e)=>setPassword(e.target.value)} sx={{ mb:1 }} />
          <FormControlLabel control={<Checkbox checked={remember} onChange={(e)=>setRemember(e.target.checked)} />} label="Remember me" />
          {err && <div style={{ color:'red', marginTop:8 }}>{err}</div>}
        </div>

        <div style={{ display:'flex', gap:8 }}>
          <button className="btn" onClick={submit}>Sign in</button>
          <button className="btn ghost" onClick={()=>{ setUsername('admin'); setPassword('admin'); }}>Auto Admin</button>
        </div>

        <div style={{ marginTop:10, color:'#6b7280', fontSize:13 }}></div>
      </motion.div>
    </div>
  );
}