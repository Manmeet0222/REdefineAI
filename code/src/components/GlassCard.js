import React from 'react';
import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', glow = false, delay = 0, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={`glass rounded-2xl p-6 ${glow ? 'glow-border animate-glow' : ''} ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
