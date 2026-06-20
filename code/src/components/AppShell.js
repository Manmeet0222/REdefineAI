import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: '◈' },
  { to: '/generate', label: 'Generate Story', icon: '✦' },
  { to: '/saved', label: 'Saved Stories', icon: '❖' },
  { to: '/templates', label: 'Templates', icon: '▣' },
  { to: '/activity', label: 'Recent Activity', icon: '◷' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen gradient-bg">
      {/* Floating blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-violet-300/30 blur-3xl animate-float" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-cyan-200/40 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Mobile topbar */}
      <div className="lg:hidden sticky top-0 z-30 glass px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="font-display text-xl font-bold gradient-text">REdefineAI</Link>
        <button onClick={() => setOpen(!open)} className="text-2xl">☰</button>
      </div>

      <div className="flex relative">
        {/* Sidebar */}
        <aside className={`${open ? 'block' : 'hidden'} lg:block fixed lg:sticky top-0 left-0 h-screen w-64 z-40 p-4`}>
          <div className="glass rounded-3xl h-full p-5 flex flex-col">
            <Link to="/dashboard" className="font-display text-2xl font-bold gradient-text mb-8 mt-2">
              REdefineAI
            </Link>
            <nav className="flex-1 space-y-1">
              {items.map(it => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg'
                        : 'text-slate-600 hover:bg-white/60'
                    }`
                  }
                >
                  <span className="text-lg">{it.icon}</span>
                  <span>{it.label}</span>
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 p-3 rounded-xl bg-white/60">
              <div className="text-xs text-slate-500">Signed in as</div>
              <div className="font-semibold text-slate-800 truncate">{user?.name}</div>
              <div className="text-xs text-slate-500 truncate">{user?.email}</div>
              <button
                onClick={() => { logout(); navigate('/login'); }}
                className="mt-3 w-full text-sm font-medium py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700 transition"
              >Logout</button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 p-4 lg:p-8 relative">
          <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
