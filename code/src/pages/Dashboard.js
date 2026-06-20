import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStories, getActivity } from '../lib/storage';
import { countWords } from '../lib/generator';
import GlassCard from '../components/GlassCard';
import EmptyState from '../components/EmptyState';

export default function Dashboard() {
  const { user } = useAuth();
  const stories = getStories();
  const activity = getActivity().slice(0, 5);
  const totalWords = stories.reduce((n, s) => n + countWords(s.content), 0);
  const favs = stories.filter(s => s.favorite).length;

  const toneCounts = {};
  stories.forEach(s => { toneCounts[s.tone] = (toneCounts[s.tone] || 0) + 1; });
  const maxTone = Math.max(1, ...Object.values(toneCounts));

  const stats = [
    { label: 'Total Stories', value: stories.length, accent: 'from-violet-500 to-fuchsia-400' },
    { label: 'Words Written', value: totalWords.toLocaleString(), accent: 'from-cyan-500 to-blue-400' },
    { label: 'Favorites', value: favs, accent: 'from-amber-400 to-rose-400' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-1">
          Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Storyteller'}</span>
        </h1>
        <p className="text-slate-600">Here's what's happening with your storytelling journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {stats.map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.05}>
            <div className={`text-xs font-medium uppercase tracking-wider bg-gradient-to-r ${s.accent} bg-clip-text text-transparent`}>
              {s.label}
            </div>
            <div className="font-display text-4xl font-bold mt-2">{s.value}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold">Recent Stories</h2>
            <Link to="/saved" className="text-sm text-violet-700 hover:underline">View all →</Link>
          </div>
          {stories.length === 0 ? (
            <EmptyState icon="✦" title="No stories yet" description="Generate your first story to get started." actionLabel="Generate Story" actionTo="/generate" />
          ) : (
            <ul className="space-y-3">
              {stories.slice(0, 5).map(s => (
                <li key={s.id} className="p-4 rounded-xl bg-white/50 hover:bg-white/80 transition">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{s.title || 'Untitled story'}</div>
                      <div className="text-xs text-slate-500 mt-1">{s.tone} · {s.length} · {countWords(s.content)} words</div>
                    </div>
                    {s.favorite && <span className="text-amber-400 text-lg">★</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard>
          <h2 className="font-display text-xl font-bold mb-4">Stories by Tone</h2>
          {Object.keys(toneCounts).length === 0 ? (
            <p className="text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(toneCounts).map(([tone, n]) => (
                <div key={tone}>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <span>{tone}</span><span>{n}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/60 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: `${(n / maxTone) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      <GlassCard>
        <h2 className="font-display text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <Link to="/generate" className="p-5 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white font-semibold hover:-translate-y-0.5 transition shadow-lg">
            ✦ Generate New Story
          </Link>
          <Link to="/templates" className="p-5 rounded-xl bg-white/70 hover:bg-white font-semibold transition">
            ▣ Browse Templates
          </Link>
          <Link to="/saved" className="p-5 rounded-xl bg-white/70 hover:bg-white font-semibold transition">
            ❖ My Story Library
          </Link>
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="font-display text-xl font-bold mb-4">Recent Activity</h2>
        {activity.length === 0 ? (
          <p className="text-sm text-slate-500">No activity yet.</p>
        ) : (
          <ul className="space-y-2">
            {activity.map(a => (
              <li key={a.id} className="flex items-start gap-3 text-sm">
                <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 flex-shrink-0" />
                <div>
                  <div className="text-slate-700">{a.message}</div>
                  <div className="text-xs text-slate-400">{new Date(a.at).toLocaleString()}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
