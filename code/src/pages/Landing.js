import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const features = [
  { icon: '✦', title: 'AI Story Generation', desc: 'Turn raw experiences into polished narratives instantly.' },
  { icon: '◈', title: 'Multi-Tone Output', desc: '7 distinct tones from Professional to Motivational.' },
  { icon: '❖', title: 'Smart Story Library', desc: 'Search, filter, favorite, and revisit anytime.' },
  { icon: '▣', title: 'Ready Templates', desc: 'LinkedIn, internship, certification — all pre-built.' },
  { icon: '◷', title: 'Activity Timeline', desc: 'Track every story, every action, every milestone.' },
  { icon: '⚡', title: 'Instant Export', desc: 'Download as TXT. Copy in one click. Share anywhere.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen gradient-bg overflow-hidden relative">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-violet-300/40 blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-200/40 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-fuchsia-200/30 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="font-display text-2xl font-bold gradient-text">REdefineAI</div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900">Login</Link>
          <Link to="/signup" className="px-5 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg hover:shadow-xl transition">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-violet-700 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Premium AI Storytelling Intelligence
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Turn your journey into <br />
            <span className="gradient-text">stories worth sharing.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            REdefineAI transforms your internships, achievements, and professional growth into compelling, personalized narratives — in seconds.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="px-7 py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-semibold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition animate-glow">
              Start Storytelling
            </Link>
            <Link to="/login" className="px-7 py-4 rounded-2xl glass font-semibold text-slate-700 hover:bg-white/80 transition">
              View Demo
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-3">Everything you need to tell your story</h2>
        <p className="text-center text-slate-600 mb-12">Built for students, interns, and early-career professionals.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 hover:-translate-y-1 transition"
            >
              <div className="text-3xl gradient-text mb-3">{f.icon}</div>
              <h3 className="font-display text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-slate-600 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { n: '01', t: 'Share your experience', d: 'Fill structured fields or paste raw text.' },
            { n: '02', t: 'Pick tone & length', d: '7 tones, 3 lengths. Find your voice.' },
            { n: '03', t: 'Generate & share', d: 'Polished story in seconds. Save, copy, export.' },
          ].map((s) => (
            <div key={s.n} className="glass rounded-2xl p-6">
              <div className="font-display text-4xl font-bold gradient-text mb-3">{s.n}</div>
              <h3 className="font-display text-lg font-bold mb-2">{s.t}</h3>
              <p className="text-slate-600 text-sm">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/40 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} REdefineAI · Crafted for storytellers
      </footer>
    </div>
  );
}
