import React, { useEffect } from 'react';
import { motion } from 'framer-motion'; 
import { useAuth } from '../context/AuthContext';

export default function Splash({ onFinish }) {
  const { setRoute } = useAuth();
  useEffect(() => {
    const t = setTimeout(() => {
      onFinish();
    }, 2500);
    return () => clearTimeout(t);
  }, [onFinish]);

  return (
    <div className="splash">
      <motion.div initial={{ scale: 0.8, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.6 }} className="splash-card">
        <div className="logo-big">MP</div>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:20, fontWeight:700, color:'#003b6b' }}>Multi-Tenant Payment Portal</div>
          <div style={{ color:'#6b7280', fontSize:13 }}>Secure payments & settlements — demo</div>
        </div>
      </motion.div>
    </div>
  );
}
