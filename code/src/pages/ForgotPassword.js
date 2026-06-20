import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import GlassCard from '../components/GlassCard';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const r = resetPassword(email, pw);
    if (r.ok) { toast('Password reset! Sign in now.'); navigate('/login'); }
    else toast(r.error, 'error');
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <GlassCard className="w-full max-w-md" glow>
        <Link to="/" className="font-display text-2xl font-bold gradient-text">REdefineAI</Link>
        <h1 className="font-display text-2xl font-bold mt-6 mb-2">Reset your password</h1>
        <p className="text-slate-600 text-sm mb-6">Enter your email and a new password.</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600">Email</label>
            <input type="email" required value={email} onChange={e=>setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-xl bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">New Password</label>
            <input type="password" required minLength={4} value={pw} onChange={e=>setPw(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-xl bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-semibold shadow-lg hover:shadow-xl transition">
            Reset Password
          </button>
        </form>
        <p className="text-sm text-center text-slate-600 mt-6">
          Remembered it? <Link to="/login" className="text-violet-700 font-semibold hover:underline">Back to login</Link>
        </p>
      </GlassCard>
    </div>
  );
}
