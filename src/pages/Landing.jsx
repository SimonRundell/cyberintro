import { useState } from 'react';
import { MODULES } from '../data/courseData';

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
 * Formats a MySQL datetime string (YYYY-MM-DD HH:MM:SS) as dd/mm/yyyy hh:mm.
 * @param {string|null} raw
 * @returns {string}
 */
function formatDateTime(raw) {
  if (!raw) return 'Unknown';
  const d = new Date(raw.replace(' ', 'T'));
  if (isNaN(d)) return raw;
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/**
 * @param {Object} props
 * @param {import('../hooks/useProgress').ProgressState} props.progress
 * @param {'idle'|'loading'|'found'|'ready'|'error'} props.status
 * @param {string|null} props.apiError
 * @param {string|null} props.lastAccessed
 * @param {(code: string) => void} props.onCodeSubmit
 * @param {() => void} props.onProceed
 * @param {() => void} props.onStartCourse
 * @param {() => void} props.onContinue
 * @param {(moduleId: number) => void} props.onGoToModule
 * @param {() => void} props.onLogout
 * @param {(moduleId: number) => boolean} props.isModuleUnlocked
 * @param {(moduleId: number) => boolean} props.isModuleComplete
 */
export default function Landing({
  progress, status, apiError, lastAccessed,
  onCodeSubmit, onProceed, onStartCourse, onContinue, onGoToModule, onLogout,
  isModuleUnlocked, isModuleComplete,
}) {
  const [code, setCode] = useState('');
  const [localError, setLocalError] = useState('');

  const hasStarted = status === 'ready' && !!progress.startDate;
  const isNewStudent = status === 'ready' && !progress.startDate;
  const completedCount = MODULES.filter(m => isModuleComplete(m.id)).length;

  const handleSubmit = () => {
    if (!code.trim()) { setLocalError('Please enter your student code.'); return; }
    onCodeSubmit(code.trim());
  };

  const renderHeroContent = () => {
    if (status === 'found') {
      const nextModule = MODULES.find(m => !progress.modules[m.id]?.passed);
      const currentOn = nextModule
        ? `Module ${nextModule.id}: ${nextModule.title}`
        : 'All modules complete';

      return (
        <div className="max-w-md mx-auto bg-white/10 backdrop-blur rounded-2xl p-6 space-y-4">
          <h2 className="text-blue-200 font-bold text-lg">Returning student found</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-400">User code</dt>
              <dd className="font-mono text-white">{progress.studentCode}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Currently on</dt>
              <dd className="text-white text-right">{currentOn}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Last accessed</dt>
              <dd className="text-white">{formatDateTime(lastAccessed)}</dd>
            </div>
          </dl>
          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={onProceed}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-base transition-colors"
            >
              Proceed →
            </button>
            <button
              onClick={onLogout}
              className="w-full py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm text-slate-300 transition-colors"
            >
              Re-enter code
            </button>
          </div>
        </div>
      );
    }

    if (status === 'loading') {
      return (
        <div className="max-w-sm mx-auto flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-300">Checking your code…</p>
        </div>
      );
    }

    if (hasStarted) {
      return (
        <div className="max-w-md mx-auto bg-white/10 backdrop-blur rounded-2xl p-6 space-y-4">
          <p className="text-blue-200 font-semibold">Welcome back! You're logged in as <span className="font-mono">{progress.studentCode}</span></p>
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>{completedCount} of {MODULES.length} modules complete</span>
              <span>{Math.round((completedCount / MODULES.length) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div
                className="bg-blue-400 h-3 rounded-full transition-all"
                style={{ width: `${(completedCount / MODULES.length) * 100}%` }}
              />
            </div>
          </div>
          <button
            onClick={onContinue}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-base transition-colors"
          >
            Continue Course →
          </button>
          <button
            onClick={onLogout}
            className="text-xs text-slate-400 hover:text-slate-300 underline"
          >
            Use a different code
          </button>
        </div>
      );
    }

    if (isNewStudent) {
      return (
        <div className="max-w-md mx-auto bg-white/10 backdrop-blur rounded-2xl p-6 space-y-4 text-center">
          <p className="text-blue-200 font-semibold">Code accepted! Ready to start?</p>
          <p className="text-slate-400 text-sm">Logged in as <span className="font-mono text-slate-300">{progress.studentCode}</span></p>
          <button
            onClick={onStartCourse}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-base transition-colors"
          >
            Start Course →
          </button>
          <button
            onClick={onLogout}
            className="text-xs text-slate-400 hover:text-slate-300 underline"
          >
            Use a different code
          </button>
        </div>
      );
    }

    // idle or error — show code entry
    return (
      <div className="max-w-sm mx-auto space-y-3">
        <input
          type="text"
          value={code}
          onChange={e => { setCode(e.target.value); setLocalError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Enter your student code"
          className="w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 text-base uppercase tracking-wider"
          maxLength={40}
          autoFocus
        />
        {(localError || apiError) && (
          <p className="text-red-400 text-sm">{localError || apiError}</p>
        )}
        <button
          onClick={handleSubmit}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-base transition-colors"
        >
          Start Course →
        </button>
      </div>
    );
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
          {renderHeroContent()}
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
              const canClick = unlocked && hasStarted;
              return (
                <button
                  key={m.id}
                  onClick={() => canClick && onGoToModule(m.id)}
                  disabled={!canClick}
                  className={`text-left rounded-2xl overflow-hidden border-2 transition-all group
                    ${complete
                      ? 'border-emerald-500'
                      : canClick
                        ? 'border-slate-600 hover:border-blue-500 cursor-pointer'
                        : 'border-slate-700 opacity-60 cursor-not-allowed'}`}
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
