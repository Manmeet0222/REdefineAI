import React, { createContext, useContext, useEffect, useState } from 'react';
import { getSession, setSession, clearSession, getUsers, saveUsers, logActivity } from '../lib/storage';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const s = getSession();
    if (s) setUser(s);
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const u = getUsers().find(x => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) return { ok: false, error: 'Invalid email or password' };
    const sess = { id: u.id, name: u.name, email: u.email };
    setSession(sess); setUser(sess);
    logActivity('login', `${u.name} signed in`);
    return { ok: true };
  };

  const signup = (name, email, password) => {
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase()))
      return { ok: false, error: 'Email already registered' };
    const u = { id: 'u_' + Date.now(), name, email, password, createdAt: Date.now() };
    users.push(u); saveUsers(users);
    const sess = { id: u.id, name: u.name, email: u.email };
    setSession(sess); setUser(sess);
    logActivity('signup', `${name} created an account`);
    return { ok: true };
  };

  const mockGoogle = () => {
    const demo = getUsers().find(u => u.email === 'demo@redefineAI.com');
    const sess = { id: demo.id, name: demo.name, email: demo.email };
    setSession(sess); setUser(sess);
    logActivity('login', 'Signed in with Google (demo)');
    return { ok: true };
  };

  const resetPassword = (email, newPassword) => {
    const users = getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (idx === -1) return { ok: false, error: 'No account with that email' };
    users[idx].password = newPassword;
    saveUsers(users);
    return { ok: true };
  };

  const logout = () => {
    clearSession(); setUser(null);
  };

  const updateProfile = (patch) => {
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...patch };
      saveUsers(users);
      const sess = { ...user, ...patch };
      setSession(sess); setUser(sess);
    }
  };

  return (
    <AuthCtx.Provider value={{ user, loading, login, signup, logout, mockGoogle, resetPassword, updateProfile }}>
      {children}
    </AuthCtx.Provider>
  );
}
