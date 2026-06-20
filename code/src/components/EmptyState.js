import React from 'react';
import { Link } from 'react-router-dom';

export default function EmptyState({ icon = '✦', title, description, actionLabel, actionTo }) {
  return (
    <div className="glass rounded-3xl p-12 text-center">
      <div className="text-6xl mb-4 gradient-text">{icon}</div>
      <h3 className="text-xl font-display font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-500 mb-6 max-w-md mx-auto">{description}</p>
      {actionTo && (
        <Link
          to={actionTo}
          className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-medium shadow-lg hover:shadow-xl transition"
        >{actionLabel}</Link>
      )}
    </div>
  );
}
