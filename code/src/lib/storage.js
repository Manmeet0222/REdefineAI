// LocalStorage helpers — acts as the "database"
const K = {
  users: 'redefineAI:users',
  session: 'redefineAI:session',
  stories: 'redefineAI:stories',
  activity: 'redefineAI:activity',
  settings: 'redefineAI:settings',
  theme: 'redefineAI:theme',
};

const read = (k, fb) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }
  catch { return fb; }
};
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

export function seedIfNeeded() {
  const users = read(K.users, null);
  if (!users) {
    write(K.users, [{
      id: 'u_demo',
      name: 'Demo User',
      email: 'demo@redefineAI.com',
      password: 'demo1234',
      createdAt: Date.now(),
    }]);
  }
  if (!read(K.stories, null)) write(K.stories, []);
  if (!read(K.activity, null)) write(K.activity, []);
  if (!read(K.settings, null)) write(K.settings, { defaultTone: 'Professional' });
}

// Users / Auth
export const getUsers = () => read(K.users, []);
export const saveUsers = (u) => write(K.users, u);
export const getSession = () => read(K.session, null);
export const setSession = (s) => write(K.session, s);
export const clearSession = () => localStorage.removeItem(K.session);

// Stories
export const getStories = () => read(K.stories, []);
export const saveStories = (s) => write(K.stories, s);
export const addStory = (story) => {
  const all = getStories();
  all.unshift(story);
  saveStories(all);
};
export const updateStory = (id, patch) => {
  const all = getStories().map(s => s.id === id ? { ...s, ...patch } : s);
  saveStories(all);
};
export const deleteStory = (id) => {
  saveStories(getStories().filter(s => s.id !== id));
};

// Activity log
export const getActivity = () => read(K.activity, []);
export const logActivity = (type, message) => {
  const all = getActivity();
  all.unshift({ id: 'a_' + Date.now(), type, message, at: Date.now() });
  write(K.activity, all.slice(0, 100));
};

// Settings
export const getSettings = () => read(K.settings, { defaultTone: 'Professional' });
export const saveSettings = (s) => write(K.settings, s);

// Theme
export const getTheme = () => localStorage.getItem(K.theme) || 'light';
export const setTheme = (t) => {
  localStorage.setItem(K.theme, t);
  if (t === 'dark') document.body.classList.add('dark');
  else document.body.classList.remove('dark');
};

// Wipe
export const clearAll = () => {
  Object.values(K).forEach(k => localStorage.removeItem(k));
  seedIfNeeded();
};
