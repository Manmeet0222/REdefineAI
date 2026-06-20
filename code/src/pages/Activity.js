import React from 'react';
import GlassCard from '../components/GlassCard';
import EmptyState from '../components/EmptyState';
import { getActivity } from '../lib/storage';

const iconFor = (type) => ({
  login: '🔐', signup: '✨', save: '★', download: '↓', delete: '✕', generate: '✦',
}[type] || '◆');

export default function Activity() {
  const items = getActivity();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Recent <span className="gradient-text">Activity</span></h1>
        <p className="text-slate-600">A timeline of everything that's happened.</p>
      </div>
      {items.length === 0 ? (
        <EmptyState icon="◷" title="No activity yet" description="Your actions will appear here as you use REdefineAI." />
      ) : (
        <GlassCard>
          <ol className="relative border-l-2 border-violet-200 ml-4 space-y-5">
            {items.map(a => (
              <li key={a.id} className="ml-6">
                <div className="absolute -left-[11px] w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-white text-xs flex items-center justify-center shadow">
                  {iconFor(a.type)}
                </div>
                <div className="font-medium text-slate-800">{a.message}</div>
                <div className="text-xs text-slate-400">{new Date(a.at).toLocaleString()}</div>
              </li>
            ))}
          </ol>
        </GlassCard>
      )}
    </div>
  );
}
