import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const nav = useNavigate();

  return (
    <div style={{ padding:28 }}>
      <div className="hero card glass" style={{ overflow:'hidden' }}>
        <div className="hero-left">
          <motion.h1 initial={{ y: 20, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay: 0.1, duration:0.6 }}>Multi-Tenant Payment Portal</motion.h1>
          <motion.p initial={{ y: 20, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay: 0.25, duration:0.6 }}>
            Secure payments, refunds, settlements and analytics for your brand and partners.
          </motion.p>
          <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.45 }}>
            <button className="btn" onClick={()=>nav('/login')}>Login</button>
            <button className="btn ghost" style={{ marginLeft:12 }} onClick={()=>nav('/login')}>Get started</button>
          </motion.div>
        </div>

        <div className="hero-right">
          <div className="card">
            <div style={{ fontWeight:700, marginBottom:8 }}>Quick overview</div>
            <div style={{ color:'#6b7280', marginBottom:12 }}>Transactions, refunds and settlements at a glance.</div>
            <div style={{ display:'flex', gap:8 }}>
              <div style={{ flex:1, padding:8, borderRadius:8, background:'linear-gradient(180deg,#fff,#f8fbff)' }}>
                <div style={{ fontSize:12, color:'#6b7280' }}>Payments</div>
                <div style={{ fontWeight:700, fontSize:18 }}>1,234</div>
              </div>
              <div style={{ flex:1, padding:8, borderRadius:8, background:'linear-gradient(180deg,#fff,#f8fbff)' }}>
                <div style={{ fontSize:12, color:'#6b7280' }}>Refunds</div>
                <div style={{ fontWeight:700, fontSize:18 }}>23</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="features" style={{ marginTop:24 }}>
        {[
          { title:'Transactions', desc:'View and manage payments', emoji:'💳' },
          { title:'Refunds', desc:'Process refunds quickly', emoji:'↩️' },
          { title:'Settlements', desc:'Configure settlement rules', emoji:'🧾' },
          { title:'Analytics', desc:'Charts & export', emoji:'📊' },
        ].map((f,i)=>(
          <motion.div key={f.title} className="card" initial={{ y:20, opacity:0 }} whileInView={{ y:0, opacity:1 }} transition={{ delay: 0.1 + i*0.08 }}>
            <div style={{ fontSize:18, fontWeight:700 }}>{f.emoji} {f.title}</div>
            <div style={{ color:'#6b7280', marginTop:6 }}>{f.desc}</div>
          </motion.div>
        ))}
      </div>

      <div className="footer">© {new Date().getFullYear()} Multi-Tenant Payment Portal</div>
    </div>
  );
}
