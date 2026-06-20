import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import GlassCard from '../components/GlassCard';

export default function Login() {
  const { login, mockGoogle } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo@redefineAI.com');
  const [password, setPassword] = useState('demo1234');

  const submit = (e) => {
    e.preventDefault();
    const r = login(email, password);
    if (r.ok) { toast('Welcome back!'); navigate('/dashboard'); }
    else toast(r.error, 'error');
  };

  const google = () => {
    mockGoogle();
    toast('Signed in with Google (demo)');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-violet-300/40 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-200/40 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <GlassCard className="w-full max-w-md relative z-10" glow>
        <Link to="/" className="font-display text-2xl font-bold gradient-text">REdefineAI</Link>
        <h1 className="font-display text-2xl font-bold mt-6 mb-2">Welcome back</h1>
        <p className="text-slate-600 text-sm mb-6">Sign in to keep telling your story.</p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600">Email</label>
            <input type="email" required value={email} onChange={e=>setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-xl bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Password</label>
            <input type="password" required value={password} onChange={e=>setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-xl bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
          </div>
          <div className="text-right">
            <Link to="/forgot" className="text-xs text-violet-700 hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-semibold shadow-lg hover:shadow-xl transition">
            Sign In
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <div className="flex-1 h-px bg-slate-200" /> or <div className="flex-1 h-px bg-slate-200" />
        </div>

        <button onClick={google} className="w-full py-3 rounded-xl bg-white border border-slate-200 font-medium text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-2">
          <span className="text-lg">🔗</span> Continue with Google
        </button>

        <p className="text-sm text-center text-slate-600 mt-6">
          New here? <Link to="/signup" className="text-violet-700 font-semibold hover:underline">Create an account</Link>
        </p>

        <div className="mt-5 text-xs text-slate-500 bg-white/40 rounded-lg p-3">
          <b>Demo account:</b> demo@redefineAI.com / demo1234
        </div>
      </GlassCard>
    </div>
  );
}
