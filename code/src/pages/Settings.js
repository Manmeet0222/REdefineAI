import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getSettings, saveSettings, getTheme, setTheme, clearAll } from '../lib/storage';
import { TONES } from '../lib/templates';

export default function Settings() {
  const { user, updateProfile, logout } = useAuth();
  const { toast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [settings, setLocalSettings] = useState(getSettings());
  const [theme, setLocalTheme] = useState(getTheme());

  const saveProfile = () => {
    updateProfile({ name });
    toast('Profile updated');
  };
  const saveDefaults = (patch) => {
    const next = { ...settings, ...patch };
    setLocalSettings(next);
    saveSettings(next);
    toast('Preferences saved');
  };
  const toggleTheme = () => {
    const t = theme === 'light' ? 'dark' : 'light';
    setLocalTheme(t); setTheme(t);
    toast(`Switched to ${t} mode`);
  };
  const wipe = () => {
    if (!window.confirm('Erase ALL data including stories and account? This cannot be undone.')) return;
    clearAll(); logout();
    toast('All data cleared', 'info');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Settings</h1>
        <p className="text-slate-600">Personalize your REdefineAI experience.</p>
      </div>

      <GlassCard>
        <h2 className="font-display text-xl font-bold mb-4">Profile</h2>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Display Name</label>
            <input value={name} onChange={e => setName(e.target.value)}
              className="mt-1 w-full px-4 py-2.5 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Email</label>
            <input disabled value={user?.email || ''} className="mt-1 w-full px-4 py-2.5 rounded-lg bg-white/40 border border-white/60 text-slate-500" />
          </div>
          <button onClick={saveProfile} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-medium">Save Profile</button>
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="font-display text-xl font-bold mb-4">Preferences</h2>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600">Default Story Tone</label>
            <select value={settings.defaultTone} onChange={e => saveDefaults({ defaultTone: e.target.value })}
              className="mt-1 w-full px-4 py-2.5 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300">
              {TONES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-white/50">
            <div>
              <div className="font-medium">Theme</div>
              <div className="text-xs text-slate-500">Currently using {theme} mode</div>
            </div>
            <button onClick={toggleTheme} className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 text-white text-sm font-medium">
              Switch to {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="font-display text-xl font-bold mb-2 text-rose-600">Danger Zone</h2>
        <p className="text-sm text-slate-600 mb-4">Permanently delete all stored data and reset the app.</p>
        <button onClick={wipe} className="px-5 py-2.5 rounded-lg bg-rose-500 text-white font-medium hover:bg-rose-600 transition">
          Clear All Data
        </button>
      </GlassCard>
    </div>
  );
}
