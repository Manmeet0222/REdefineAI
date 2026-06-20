import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { useToast } from '../context/ToastContext';
import { TONES, LENGTHS } from '../lib/templates';
import { generateStory, extractKeywords, generateHashtags, generateHeadline, scoreStory, summarize, buildTimeline, expandStory, shortenStory, countWords } from '../lib/generator';
import { addStory, logActivity, getSettings } from '../lib/storage';
import { downloadTxt, copyText } from '../lib/export';

const empty = {
  title: '', skills: '', challenges: '', solution: '',
  achievements: '', review: '', linkedin: '', audioFile: '', resumeFile: '',
};

export default function Generate() {
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const settings = getSettings();

  const [mode, setMode] = useState('structured');
  const [data, setData] = useState(empty);
  const [quickText, setQuickText] = useState('');
  const [tone, setTone] = useState(settings.defaultTone || 'Professional');
  const [length, setLength] = useState('Medium');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.prefill) {
      setData({ ...empty, ...location.state.prefill });
      if (location.state.prefill.tone) setTone(location.state.prefill.tone);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  const update = (k, v) => setData(prev => ({ ...prev, [k]: v }));

  const handleFile = (k, e) => {
    const f = e.target.files?.[0];
    if (f) { update(k, f.name); toast(`${f.name} attached`, 'info'); }
  };

  const doGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      const payload = {
        ...data,
        skills: data.skills ? data.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      };
      const out = generateStory({ tone, length, data: payload, mode, quickText });
      setStory(out);
      setLoading(false);
      toast('Story generated ✨');
    }, 600);
  };

  const doSave = () => {
    if (!story) return toast('Generate a story first', 'error');
    const id = 's_' + Date.now();
    addStory({
      id,
      title: data.title || generateHeadline(story).slice(0, 60),
      content: story, tone, length, favorite: false, createdAt: Date.now(),
      meta: { headline: generateHeadline(story, data.title), score: scoreStory(story) },
    });
    logActivity('save', `Saved story "${data.title || 'Untitled'}"`);
    toast('Story saved to library');
  };

  const doDownload = () => {
    if (!story) return;
    downloadTxt(data.title || 'redefineAI-story', story);
    logActivity('download', `Downloaded "${data.title || 'Untitled'}"`);
    toast('Downloaded as TXT');
  };

  const doCopy = async () => {
    if (!story) return;
    const ok = await copyText(story);
    toast(ok ? 'Copied to clipboard' : 'Copy failed', ok ? 'success' : 'error');
  };

  const keywords = story ? extractKeywords(story) : [];
  const hashtags = story ? generateHashtags(story, tone) : [];
  const headline = story ? generateHeadline(story, data.title) : '';
  const score = story ? scoreStory(story) : 0;
  const summary = story ? summarize(story) : '';
  const timeline = story ? buildTimeline(data) : [];

  const fields = [
    ['title', 'Project Title', 'e.g. AI Marketing Dashboard'],
    ['skills', 'Skills Learned', 'React, Tailwind, Figma (comma separated)'],
    ['challenges', 'Challenges Faced', 'What made this hard?'],
    ['solution', 'Solution / Contribution', 'How did you solve it?'],
    ['achievements', 'Achievement Points', 'Outcomes, metrics, recognition'],
    ['review', 'Internship Review', 'Feedback received'],
    ['linkedin', 'LinkedIn Post URL', 'https://linkedin.com/...'],
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Generate <span className="gradient-text">Story</span></h1>
          <p className="text-slate-600">Turn your experience into a polished narrative.</p>
        </div>
        <div className="glass rounded-xl p-1 flex">
          {['structured', 'quick'].map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${mode === m ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white' : 'text-slate-600'}`}>
              {m === 'structured' ? 'Structured' : 'Quick'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-2 space-y-4">
          {mode === 'structured' ? (
            <div className="grid md:grid-cols-2 gap-4">
              {fields.map(([k, label, ph], i) => (
                <GlassCard key={k} delay={i * 0.04} className="!p-5">
                  <label className="text-xs font-semibold text-violet-700 uppercase tracking-wider">{label}</label>
                  {['challenges', 'solution', 'achievements', 'review'].includes(k) ? (
                    <textarea rows={3} value={data[k]} onChange={e => update(k, e.target.value)} placeholder={ph}
                      className="mt-2 w-full px-3 py-2 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300 resize-none" />
                  ) : (
                    <input value={data[k]} onChange={e => update(k, e.target.value)} placeholder={ph}
                      className="mt-2 w-full px-3 py-2 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300" />
                  )}
                </GlassCard>
              ))}
              <GlassCard delay={0.28} className="!p-5">
                <label className="text-xs font-semibold text-violet-700 uppercase tracking-wider">Audio-to-Text Upload</label>
                <input type="file" accept="audio/*" onChange={e => handleFile('audioFile', e)}
                  className="mt-2 w-full text-sm" />
                {data.audioFile && <div className="mt-2 text-xs text-slate-500">📎 {data.audioFile}</div>}
              </GlassCard>
              <GlassCard delay={0.32} className="!p-5">
                <label className="text-xs font-semibold text-violet-700 uppercase tracking-wider">Resume / Certificate</label>
                <input type="file" onChange={e => handleFile('resumeFile', e)} className="mt-2 w-full text-sm" />
                {data.resumeFile && <div className="mt-2 text-xs text-slate-500">📎 {data.resumeFile}</div>}
              </GlassCard>
            </div>
          ) : (
            <GlassCard className="!p-5">
              <label className="text-xs font-semibold text-violet-700 uppercase tracking-wider">Paste Your Raw Experience</label>
              <textarea rows={14} value={quickText} onChange={e => setQuickText(e.target.value)}
                placeholder="Describe your internship, achievements, or project in your own words..."
                className="mt-2 w-full px-4 py-3 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300 resize-none" />
            </GlassCard>
          )}

          <GlassCard className="!p-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold text-violet-700 uppercase tracking-wider">Story Length</label>
                <div className="mt-2 flex gap-2">
                  {LENGTHS.map(l => (
                    <button key={l} onClick={() => setLength(l)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${length === l ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white' : 'bg-white/70 text-slate-600'}`}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-violet-700 uppercase tracking-wider">Story Tone</label>
                <select value={tone} onChange={e => setTone(e.target.value)}
                  className="mt-2 w-full px-3 py-2 rounded-lg bg-white/70 border border-white/80 focus:outline-none focus:ring-2 focus:ring-violet-300">
                  {TONES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Output */}
        <div className="space-y-4">
          <GlassCard glow className="!p-5">
            <button onClick={doGenerate} disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-bold text-lg shadow-lg hover:shadow-xl transition disabled:opacity-60">
              {loading ? 'Generating…' : '✦ Generate Story'}
            </button>
            {story && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={doGenerate} className="py-2 rounded-lg bg-white/70 text-sm font-medium hover:bg-white">↻ Rewrite</button>
                <button onClick={() => setStory(expandStory(story))} className="py-2 rounded-lg bg-white/70 text-sm font-medium hover:bg-white">+ Expand</button>
                <button onClick={() => setStory(shortenStory(story))} className="py-2 rounded-lg bg-white/70 text-sm font-medium hover:bg-white">– Shorten</button>
                <button onClick={doSave} className="py-2 rounded-lg bg-white/70 text-sm font-medium hover:bg-white">★ Save</button>
                <button onClick={doCopy} className="py-2 rounded-lg bg-white/70 text-sm font-medium hover:bg-white">⧉ Copy</button>
                <button onClick={doDownload} className="py-2 rounded-lg bg-white/70 text-sm font-medium hover:bg-white">↓ TXT</button>
              </div>
            )}
          </GlassCard>

          {story && (
            <>
              <GlassCard className="!p-5">
                <div className="text-xs font-semibold text-violet-700 uppercase mb-2">AI Headline</div>
                <div className="font-display font-bold text-lg">{headline}</div>
              </GlassCard>

              <GlassCard className="!p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold text-violet-700 uppercase">AI Story Score</div>
                  <div className="font-display text-2xl font-bold gradient-text">{score}</div>
                </div>
                <div className="h-2 rounded-full bg-white/60 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400" style={{ width: `${score}%` }} />
                </div>
              </GlassCard>

              <GlassCard className="!p-5">
                <div className="text-xs font-semibold text-violet-700 uppercase mb-2">Keywords</div>
                <div className="flex flex-wrap gap-1.5">
                  {keywords.map(k => <span key={k} className="px-2 py-1 rounded-md bg-violet-100 text-violet-700 text-xs">{k}</span>)}
                </div>
                <div className="text-xs font-semibold text-violet-700 uppercase mb-2 mt-4">Hashtags</div>
                <div className="flex flex-wrap gap-1.5">
                  {hashtags.map(h => <span key={h} className="px-2 py-1 rounded-md bg-cyan-100 text-cyan-700 text-xs">{h}</span>)}
                </div>
              </GlassCard>

              <GlassCard className="!p-5">
                <div className="text-xs font-semibold text-violet-700 uppercase mb-2">AI Summary</div>
                <p className="text-sm text-slate-700">{summary}</p>
              </GlassCard>

              {timeline.length > 0 && (
                <GlassCard className="!p-5">
                  <div className="text-xs font-semibold text-violet-700 uppercase mb-3">AI Timeline</div>
                  <ol className="space-y-3">
                    {timeline.map((t, i) => (
                      <li key={i} className="flex gap-3">
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-white text-xs font-bold flex items-center justify-center">{i+1}</div>
                        <div>
                          <div className="font-semibold text-sm">{t.label}</div>
                          <div className="text-xs text-slate-500">{t.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </GlassCard>
              )}
            </>
          )}
        </div>
      </div>

      {/* Generated story display */}
      {story && (
        <GlassCard glow className="!p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-bold gradient-text">Your Story</h2>
            <div className="text-sm text-slate-500">{countWords(story)} words</div>
          </div>
          <div className="prose prose-slate max-w-none whitespace-pre-wrap text-slate-700 leading-relaxed text-[15px]">
            {story}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
