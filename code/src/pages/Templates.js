import React from 'react';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const templates = [
  {
    id: 'linkedin',
    title: 'LinkedIn Success Story',
    desc: 'Polished post format for sharing wins with your network.',
    icon: '💼',
    accent: 'from-blue-500 to-cyan-400',
    prefill: {
      title: 'My LinkedIn Milestone',
      tone: 'LinkedIn Style',
      skills: 'Personal branding, content writing, networking',
      challenges: 'Standing out in a saturated feed',
      solution: 'Posted consistently with authentic stories and engaged with the community daily',
      achievements: 'Grew network by 3x and received 5+ interview opportunities',
    },
  },
  {
    id: 'internship',
    title: 'Internship Experience',
    desc: 'Reflective narrative for your internship journey.',
    icon: '🎓',
    accent: 'from-violet-500 to-fuchsia-400',
    prefill: {
      title: 'My Internship Journey',
      tone: 'Inspirational',
      skills: 'Teamwork, problem-solving, agile workflow',
      challenges: 'Adapting to a real-world fast-paced environment',
      solution: 'Asked questions early, documented learnings, and contributed beyond my role',
      achievements: 'Shipped 2 features used by thousands of users',
      review: 'Showed exceptional ownership and growth.',
    },
  },
  {
    id: 'community',
    title: 'Community Impact Story',
    desc: 'Highlight your social impact and volunteer work.',
    icon: '🌍',
    accent: 'from-emerald-500 to-teal-400',
    prefill: {
      title: 'Building a Stronger Community',
      tone: 'Emotional',
      skills: 'Leadership, empathy, event organization',
      challenges: 'Limited resources and small team',
      solution: 'Mobilized volunteers and partnered with local organizations',
      achievements: 'Impacted 500+ people through a single initiative',
    },
  },
  {
    id: 'cert',
    title: 'Certification Journey',
    desc: 'Tell the story behind earning a meaningful certification.',
    icon: '🏆',
    accent: 'from-amber-400 to-orange-400',
    prefill: {
      title: 'Earning My Certification',
      tone: 'Motivational',
      skills: 'Discipline, deep work, consistent learning',
      challenges: 'Balancing study with a full schedule',
      solution: 'Built a daily routine, used spaced repetition, and joined a study group',
      achievements: 'Passed on the first attempt with distinction',
    },
  },
  {
    id: 'achievement',
    title: 'Professional Achievement',
    desc: 'Showcase a major win in your career.',
    icon: '✦',
    accent: 'from-violet-500 to-cyan-400',
    prefill: {
      title: 'My Career Milestone',
      tone: 'Professional',
      skills: 'Strategy, execution, stakeholder management',
      challenges: 'Tight timeline with high visibility',
      solution: 'Structured the work into milestones with weekly checkpoints',
      achievements: 'Delivered on time and exceeded success metrics',
    },
  },
];

export default function Templates() {
  const navigate = useNavigate();
  const use = (t) => navigate('/generate', { state: { prefill: t.prefill } });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Story <span className="gradient-text">Templates</span></h1>
        <p className="text-slate-600">Hand-crafted starting points for common journeys.</p>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {templates.map((t, i) => (
          <GlassCard key={t.id} delay={i * 0.05}>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.accent} flex items-center justify-center text-2xl shadow-lg mb-4`}>{t.icon}</div>
            <h3 className="font-display text-xl font-bold mb-2">{t.title}</h3>
            <p className="text-slate-600 text-sm mb-5">{t.desc}</p>
            <button onClick={() => use(t)} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-medium shadow hover:shadow-lg transition">
              Use Template →
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
