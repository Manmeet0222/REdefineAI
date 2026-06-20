// Mock AI helpers — pure JavaScript, deterministic, easy to explain in viva.
import { fillTemplate } from './templates';

export function generateStory({ tone, length, data, mode, quickText }) {
  if (mode === 'quick' && quickText && quickText.trim()) {
    // Quick mode: lightly transform the raw text + wrap with intro/outro by tone.
    const sentences = quickText.split(/(?<=[.!?])\s+/).filter(Boolean);
    const intro = `Reflecting on this experience, here is what stood out.\n\n`;
    const outro = `\n\nIt is moments like these that shape the professional I am becoming.`;
    const body = sentences.join(' ');
    return intro + body + outro;
  }
  return fillTemplate(tone, length, data);
}

export function extractKeywords(text) {
  if (!text) return [];
  const stop = new Set(('a an the and or but of in on for to with from as is are was were be been being it this that these those i we you my our your they them their he she his her not no so do does did have has had will would can could should may might just about into over under more most some any all').split(' '));
  const counts = {};
  text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).forEach(w => {
    if (w.length < 4 || stop.has(w)) return;
    counts[w] = (counts[w] || 0) + 1;
  });
  return Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([w])=>w);
}

export function detectAchievements(text) {
  if (!text) return [];
  const lines = text.split(/\n|\.\s+/).filter(l => /\b(built|shipped|delivered|launched|won|achieved|led|reduced|increased|improved|created|designed|implemented|automated|saved|grew|scaled)\b/i.test(l));
  return lines.slice(0, 5).map(l => l.trim().replace(/\.$/, ''));
}

export function generateHashtags(text, tone) {
  const base = ['#CareerGrowth', '#LearningInPublic', '#Internship', '#ProfessionalJourney', '#REdefineAI'];
  const kw = extractKeywords(text).slice(0,3).map(w => '#' + w[0].toUpperCase() + w.slice(1));
  const toneTag = tone ? '#' + tone.replace(/\s+/g, '') : '';
  return [...new Set([...base.slice(0,3), ...kw, toneTag].filter(Boolean))];
}

export function generateHeadline(text, title) {
  if (title) return `How I Made "${title}" a Defining Chapter in My Growth`;
  const kw = extractKeywords(text);
  if (kw.length) return `Lessons in ${kw[0][0].toUpperCase()+kw[0].slice(1)}: A Journey Worth Sharing`;
  return 'A Story of Growth, Grit, and Real Results';
}

export function scoreStory(text) {
  if (!text) return 0;
  const words = text.trim().split(/\s+/).length;
  const sentences = text.split(/[.!?]+/).filter(Boolean).length || 1;
  const avgLen = words / sentences;
  let score = 50;
  if (words > 80) score += 10;
  if (words > 200) score += 10;
  if (avgLen > 8 && avgLen < 22) score += 15;
  if (/\b(I|my|we|our)\b/.test(text)) score += 5;
  if (detectAchievements(text).length >= 2) score += 10;
  return Math.min(100, score);
}

export function summarize(text) {
  if (!text) return '';
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length <= 2) return text;
  return sentences.slice(0, 2).join(' ');
}

export function buildTimeline(data) {
  const items = [];
  if (data.title) items.push({ label: 'Project Started', desc: data.title });
  if (data.skills && data.skills.length) items.push({ label: 'Skills Built', desc: (Array.isArray(data.skills)?data.skills.join(', '):data.skills) });
  if (data.challenges) items.push({ label: 'Challenge Faced', desc: data.challenges });
  if (data.solution) items.push({ label: 'Solution Delivered', desc: data.solution });
  if (data.achievements) items.push({ label: 'Outcome Achieved', desc: data.achievements });
  return items;
}

export function expandStory(text) {
  if (!text) return text;
  return text + `\n\nLooking back, the lessons from this chapter continue to shape how I approach every new opportunity. The patterns I learned — staying close to the problem, communicating early, and shipping iteratively — are now part of how I work by default.`;
}

export function shortenStory(text) {
  if (!text) return text;
  const paragraphs = text.split(/\n{2,}/);
  if (paragraphs.length > 2) return paragraphs.slice(0, 2).join('\n\n');
  const sentences = text.split(/(?<=[.!?])\s+/);
  return sentences.slice(0, Math.max(2, Math.ceil(sentences.length / 2))).join(' ');
}

export function countWords(text) {
  return text ? text.trim().split(/\s+/).filter(Boolean).length : 0;
}
