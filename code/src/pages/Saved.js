import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import EmptyState from '../components/EmptyState';
import { getStories, updateStory, deleteStory, logActivity } from '../lib/storage';
import { useToast } from '../context/ToastContext';
import { downloadTxt, copyText } from '../lib/export';
import { countWords } from '../lib/generator';
import { TONES } from '../lib/templates';

export default function Saved() {
  const { toast } = useToast();
  const [stories, setStories] = useState(getStories());
  const [q, setQ] = useState('');
  const [filterTone, setFilterTone] = useState('All');
  const [filterFav, setFilterFav] = useState(false);
  const [editing, setEditing] = useState(null);
  const [editContent, setEditContent] = useState('');

  const refresh = () => setStories(getStories());

  const toggleFav = (s) => {
    updateStory(s.id, { favorite: !s.favorite });
    refresh();
    toast(s.favorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const remove = (s) => {
    if (!window.confirm('Delete this story?')) return;
    deleteStory(s.id); refresh();
    logActivity('delete', `Deleted "${s.title}"`);
    toast('Story deleted', 'info');
  };

  const startEdit = (s) => { setEditing(s); setEditContent(s.content); };
  const saveEdit = () => {
    updateStory(editing.id, { content: editContent });
    setEditing(null); refresh();
    toast('Story updated');
  };

  const filtered = stories.filter(s => {
    if (filterFav && !s.favorite) return false;
    if (filterTone !== 'All' && s.tone !== filterTone) return false;
    if (q && !(s.title || '').toLowerCase().includes(q.toLowerCase()) && !(s.content || '').toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Saved <span className="gradient-text">Stories</span></h1>
        <p className="text-slate-600">{stories.length} {stories.length === 1 ? 'story' : 'stories'} in your library.</p>
      </div>

      <GlassCard className="!p-4">
        <div className="flex flex-wrap gap-3">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 Search stories…"
            className="flex-1 min-w-[200px] px-4 py-2 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
          <select value={filterTone} onChange={e => setFilterTone(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300">
            <option>All</option>
            {TONES.map(t => <option key={t}>{t}</option>)}
          </select>
          <button onClick={() => setFilterFav(f => !f)}
            className={`px-4 py-2 rounded-lg font-medium transition ${filterFav ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-white' : 'bg-white/70'}`}>
            ★ Favorites
          </button>
        </div>
      </GlassCard>

      {filtered.length === 0 ? (
        <EmptyState icon="❖" title="No stories found" description="Generate your first story or adjust your filters." actionLabel="Generate Story" actionTo="/generate" />
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((s, i) => (
            <GlassCard key={s.id} delay={i * 0.04} className="flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-lg leading-tight">{s.title || 'Untitled'}</h3>
                <button onClick={() => toggleFav(s)} className={`text-xl ${s.favorite ? 'text-amber-400' : 'text-slate-300 hover:text-amber-400'}`}>★</button>
              </div>
              <div className="flex gap-2 mb-3">
                <span className="text-xs px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">{s.tone}</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-cyan-100 text-cyan-700">{s.length}</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">{countWords(s.content)}w</span>
              </div>
              <p className="text-sm text-slate-600 line-clamp-4 flex-1">{s.content}</p>
              <div className="mt-4 grid grid-cols-4 gap-1 text-xs">
                <button onClick={() => startEdit(s)} className="py-2 rounded-lg bg-white/70 hover:bg-white font-medium">Edit</button>
                <button onClick={async () => { const ok = await copyText(s.content); toast(ok?'Copied':'Failed', ok?'success':'error'); }} className="py-2 rounded-lg bg-white/70 hover:bg-white font-medium">Copy</button>
                <button onClick={() => { downloadTxt(s.title || 'story', s.content); toast('Downloaded'); }} className="py-2 rounded-lg bg-white/70 hover:bg-white font-medium">TXT</button>
                <button onClick={() => remove(s)} className="py-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 font-medium">Delete</button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="glass rounded-2xl p-6 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-display font-bold text-xl mb-3">Edit Story</h3>
            <textarea rows={16} value={editContent} onChange={e => setEditContent(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300 resize-none" />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg bg-white/70 font-medium">Cancel</button>
              <button onClick={saveEdit} className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-medium">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
