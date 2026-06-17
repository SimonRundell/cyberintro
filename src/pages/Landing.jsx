/**
 * @file Landing.jsx
 * Home page shown on first visit and when the student navigates back from a module.
 * Handles two states: new visitor (name-entry form) and returning student (progress summary).
 */

import { useState } from 'react';
import { MODULES } from '../data/courseData';

/** @returns {JSX.Element} Large decorative shield SVG for the hero section */
function ShieldLogo() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 4L8 18v22c0 18.8 13.7 36.4 32 40 18.3-3.6 32-21.2 32-40V18L40 4z" fill="url(#sg)" />
      <path d="M28 40l9 9 16-16" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="sg" x1="8" y1="4" x2="72" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const GRADIENT_CLASSES = {
  1: 'from-blue-700 to-indigo-900',
  2: 'from-violet-700 to-purple-900',
  3: 'from-red-700 to-rose-900',
  4: 'from-emerald-700 to-green-900',
  5: 'from-orange-700 to-amber-900',
  6: 'from-teal-700 to-cyan-900',
  7: 'from-indigo-700 to-slate-900',
};

/**
 * Home page — entry point for new and returning students.
 *
 * @param {Object} props
 * @param {import('../hooks/useProgress').ProgressState} props.progress
 * @param {(name: string) => void} props.onStart - Called with first name when starting fresh
 * @param {() => void} props.onContinue - Navigates to the next incomplete module
 * @param {(moduleId: number) => void} props.onGoToModule - Navigates directly to a specific module
 * @param {(moduleId: number) => boolean} props.isModuleUnlocked
 * @param {(moduleId: number) => boolean} props.isModuleComplete
 * @returns {JSX.Element}
 */
export default function Landing({ progress, onStart, onContinue, onGoToModule, isModuleUnlocked, isModuleComplete }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const hasProgress = !!progress.firstName;
  const completedCount = MODULES.filter(m => isModuleComplete(m.id)).length;

  const handleStart = () => {
    if (!name.trim()) { setError('Please enter your first name to begin.'); return; }
    onStart(name.trim());
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero */}
      <div
        className="relative bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80')" }}
      >
        <div className="absolute inset-0 bg-slate-900/80" />
        <div className="relative max-w-4xl mx-auto px-6 py-20 text-center text-white">
          <div className="flex justify-center mb-6">
            <ShieldLogo />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 leading-tight">
            Cybersecurity Essentials
          </h1>
          <p className="text-blue-300 text-lg sm:text-xl mb-2 font-medium">Stay safe. Stay smart. Stay in control.</p>
          <p className="text-slate-400 text-sm mb-10">Year 9 Computing · 7 modules · ~3 hours · Certificate of completion</p>

          {hasProgress ? (
            <div className="max-w-md mx-auto bg-white/10 backdrop-blur rounded-2xl p-6 space-y-4">
              <p className="text-blue-200 font-semibold">Welcome back, {progress.firstName}! 👋</p>
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>{completedCount} of {MODULES.length} modules complete</span>
                  <span>{Math.round((completedCount / MODULES.length) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3">
                  <div className="bg-blue-400 h-3 rounded-full transition-all" style={{ width: `${(completedCount / MODULES.length) * 100}%` }} />
                </div>
              </div>
              <button
                onClick={onContinue}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-base transition-colors"
              >
                Continue Course →
              </button>
              <button
                onClick={onStart.bind(null, '')}
                className="text-xs text-slate-400 hover:text-slate-300 underline"
              >
                Start over with a different name
              </button>
            </div>
          ) : (
            <div className="max-w-sm mx-auto space-y-3">
              <input
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError(''); }}
                onKeyDown={e => e.key === 'Enter' && handleStart()}
                placeholder="Enter your first name..."
                className="w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 text-base"
                maxLength={40}
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                onClick={handleStart}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-base transition-colors"
              >
                Start Course →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* About section */}
      <div className="bg-slate-800 py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white font-bold text-xl mb-6 text-center">What you'll learn</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { icon: '🛡️', text: 'Recognise cyber threats' },
              { icon: '🔐', text: 'Create strong passwords' },
              { icon: '🎣', text: 'Spot phishing & scams' },
              { icon: '🌐', text: 'Browse safely online' },
              { icon: '👣', text: 'Protect your privacy' },
              { icon: '🚨', text: 'Respond to incidents' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-2 text-slate-300 text-sm">
                <span className="text-xl">{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Module grid */}
      <div className="bg-slate-900 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white font-bold text-xl mb-6 text-center">Course Modules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MODULES.map(m => {
              const unlocked = isModuleUnlocked(m.id);
              const complete = isModuleComplete(m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => unlocked && hasProgress && onGoToModule(m.id)}
                  disabled={!unlocked || !hasProgress}
                  className={`text-left rounded-2xl overflow-hidden border-2 transition-all group
                    ${complete ? 'border-emerald-500' : unlocked && hasProgress ? 'border-slate-600 hover:border-blue-500 cursor-pointer' : 'border-slate-700 opacity-60 cursor-not-allowed'}`}
                >
                  <div className={`bg-gradient-to-br ${GRADIENT_CLASSES[m.id]} px-4 py-5 relative`}>
                    <div className="text-3xl mb-2">{m.icon}</div>
                    {complete && (
                      <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">✓ Done</span>
                    )}
                    {!unlocked && (
                      <span className="absolute top-3 right-3 text-lg">🔒</span>
                    )}
                    <p className="text-white font-bold text-sm leading-snug">{m.title}</p>
                  </div>
                  <div className="bg-slate-800 px-4 py-3">
                    <p className="text-slate-400 text-xs mb-1">{m.subtitle}</p>
                    <p className="text-slate-500 text-xs">⏱ {m.duration}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
