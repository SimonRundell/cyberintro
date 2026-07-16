/**
 * @file App.jsx
 * Application root. Adds hash-based routing so each lesson module has its own
 * shareable link (/#/module1, /#/module2, /#/module3). Module 1 auto-generates
 * a student code; Modules 2 and 3 require the student to enter it.
 *
 * Routing uses HashRouter so no server-side configuration is needed.
 */

import { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { useProgress, generateCode } from './hooks/useProgress';
import { MODULES } from './data/courseData';
import Layout from './components/Layout';
import ModulePage from './pages/ModulePage';
import CertificatePage from './pages/CertificatePage';
import CMFloatAd from './cmFloatAd';

/** Loads /.config.json then renders the router. */
export default function App() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch('/.config.json')
      .then(r => r.json())
      .then(setConfig)
      .catch(() => setConfig({ apiBase: '/api' }));
  }, []);

  if (!config) return null;

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/module1" replace />} />
        <Route path="/module1" element={<ModuleRoute key="m1" config={config} moduleNumber={1} />} />
        <Route path="/module2" element={<ModuleRoute key="m2" config={config} moduleNumber={2} />} />
        <Route path="/module3" element={<ModuleRoute key="m3" config={config} moduleNumber={3} />} />
      </Routes>
    </HashRouter>
  );
}

/**
 * Handles a single module lesson session.
 *
 * - Module 1: auto-generates a student code and displays it before starting.
 * - Modules 2 & 3: prompts for the code from the previous lesson and verifies
 *   that the preceding module has been passed before granting access.
 *
 * @param {{ config: { apiBase: string }, moduleNumber: number }} props
 */
function ModuleRoute({ config, moduleNumber }) {
  const {
    progress, status, apiError, lastAccessed,
    initialize, proceed, startCourse, completeExercise, completeModule,
    checkCode, logout,
  } = useProgress(config.apiBase);

  // 'entry' | 'module' | 'complete' | 'certificate'
  const [view, setView] = useState('entry');
  const [prereqError, setPrereqError] = useState('');

  // Set by handleNewStart; signals useEffect to call startCourse after API responds.
  const pendingStartRef = useRef(false);

  const navigate = useNavigate();
  const module = MODULES.find(m => m.id === moduleNumber);

  // When progress loads, jump the student to the right place automatically.
  // This handles both auto-resume (sessionStorage) and manual code entry.
  // Note: handleModuleComplete sets view directly, so it bypasses this entirely —
  // the "Module X Complete" screen still shows after finishing a live quiz.
  useEffect(() => {
    if (status !== 'ready' && status !== 'found') return;

    const allPassed = MODULES.every(m => progress.modules[m.id]?.passed);
    const firstIncomplete = MODULES.find(m => !progress.modules[m.id]?.passed);

    // Find the module this student should be on right now.
    // All done → module 3 (certificate); otherwise → first incomplete.
    const targetId = allPassed ? 3 : firstIncomplete?.id;

    if (targetId !== moduleNumber) {
      // Wrong module page — navigate to the right one.
      // sessionStorage already holds the code, so the target module auto-loads.
      navigate(`/module${targetId}`);
      return;
    }

    // We're on the correct module. Decide the view.
    if (allPassed && moduleNumber === 3) {
      setView('certificate');
      return;
    }

    if (moduleNumber === 1) {
      if (pendingStartRef.current) {
        pendingStartRef.current = false;
        startCourse();
        setView('module');
      } else if (progress.startDate) {
        setView('module');
      }
      // else: brand-new student — stay on entry
    } else {
      // Modules 2+: we know prev is passed (we're the first incomplete)
      // but validate in case of unusual DB state.
      const prevPassed = progress.modules[moduleNumber - 1]?.passed === true;
      if (prevPassed) {
        setView('module');
      } else {
        setPrereqError(
          `You need to complete and pass Module ${moduleNumber - 1} before you can access this module. ` +
          `Check you have entered the correct code.`
        );
      }
    }
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Called by ModuleEntry (new-student path) with the locally generated code. */
  const handleNewStart = (pendingCode) => {
    // console.log(`[ModuleRoute ${moduleNumber}] handleNewStart("${pendingCode}") — setting pendingStartRef`);
    pendingStartRef.current = true;
    initialize(pendingCode);
  };

  const handleModuleComplete = (moduleId, score, total) => {
    // console.log(`[ModuleRoute ${moduleNumber}] handleModuleComplete(moduleId=${moduleId}, score=${score}, total=${total})`);
    const passed = completeModule(moduleId, score, total);
    // console.log(`[ModuleRoute ${moduleNumber}] completeModule returned passed=${passed}`);
    if (!passed) return;
    if (moduleNumber === 3) {
      setView('certificate');
    } else {
      setView('complete');
    }
  };

  if (view === 'certificate') {
    return (
      <>
        <CertificatePage progress={progress} onGoHome={() => setView('module')} />
        <CMFloatAd bgColor="transparent" />
      </>
    );
  }

  if (view === 'module') {
    return (
      <>
        <Layout progress={progress} onGoHome={() => setView('entry')} currentModuleId={moduleNumber}>
          <ModulePage
            key={moduleNumber}
            module={module}
            progress={progress}
            onExerciseComplete={completeExercise}
            onModuleComplete={handleModuleComplete}
            onGoHome={() => setView('entry')}
          />
        </Layout>
        <CMFloatAd bgColor="transparent" />
      </>
    );
  }

  if (view === 'complete') {
    return (
      <ModuleComplete
        moduleNumber={moduleNumber}
        studentCode={progress.studentCode}
        quizScore={progress.modules[moduleNumber]?.quizScore}
        quizTotal={progress.modules[moduleNumber]?.quizTotal}
        onLogout={logout}
        onReview={() => setView('module')}
      />
    );
  }

  // entry view
  return (
    <>
      <ModuleEntry
        moduleNumber={moduleNumber}
        status={status}
        apiError={apiError || prereqError}
        lastAccessed={lastAccessed}
        studentCode={progress.studentCode}
        progress={progress}
        onNewStart={handleNewStart}
        onDirectStart={() => { startCourse(); setView('module'); }}
        onInitialize={initialize}
        onCheckCode={checkCode}
        onContinueModule={() => setView('module')}
        onProceed={proceed}
        onLogout={() => { logout(); setPrereqError(''); }}
      />
      <CMFloatAd bgColor="transparent" color="white" />
    </>
  );
}

// ─── Module Entry Screen ────────────────────────────────────────────────────

/**
 * Entry screen for a module.
 *
 * Module 1 — two paths:
 *   New student: a code is pre-generated locally (no DB call yet) and shown.
 *     The DB record is only created when "Start Module 1" is clicked.
 *   Returning student: "Already have a code?" reveals an input to enter their
 *     existing code so they can resume or skip to the completion screen.
 *
 * Modules 2 & 3: ask the student to enter their code from the previous lesson.
 */
function ModuleEntry({
  moduleNumber, status, apiError, lastAccessed, studentCode, progress,
  onNewStart, onDirectStart, onInitialize, onCheckCode, onContinueModule, onProceed, onLogout,
}) {
  const module = MODULES.find(m => m.id === moduleNumber);

  // Always generate a fresh pending code — never read sessionStorage here.
  // useProgress owns the session; reading it in two places caused stale codes
  // (e.g. the "123456" test value) to appear as the student's code.
  const [pendingCode, setPendingCode] = useState(() => generateCode());
  const [codeChecking, setCodeChecking] = useState(false);

  const [inputCode, setInputCode] = useState('');
  const [localError, setLocalError] = useState('');
  const [showReturning, setShowReturning] = useState(false);
  const [returningInput, setReturningInput] = useState('');
  const [returningError, setReturningError] = useState('');

  const handleCodeSubmit = () => {
    const trimmed = inputCode.trim();
    if (!trimmed) { setLocalError('Please enter your lesson code.'); return; }
    if (!/^\d{6}$/.test(trimmed)) { setLocalError('Your lesson code should be a 6-digit number.'); return; }
    setLocalError('');
    onInitialize(trimmed);
  };

  const handleRefreshCode = async () => {
    setCodeChecking(true);
    let attempts = 0;
    let fresh = generateCode();
    // Try up to 10 candidates; chance of collision is negligible beyond 2–3.
    while (attempts < 10) {
      const taken = await onCheckCode(fresh);
      if (!taken) break;
      fresh = generateCode();
      attempts++;
    }
    sessionStorage.removeItem('cyberStudentCode');
    setPendingCode(fresh);
    setCodeChecking(false);
  };

  const handleReturningSubmit = () => {
    const trimmed = returningInput.trim();
    if (!trimmed) { setReturningError('Please enter your code.'); return; }
    if (!/^\d{6}$/.test(trimmed)) { setReturningError('Your code should be a 6-digit number.'); return; }
    setReturningError('');
    onInitialize(trimmed);
  };

  const isLoading = status === 'loading';
  const isReady = status === 'ready';
  const isFound = status === 'found';

  const gradients = {
    1: 'from-blue-800 to-indigo-950',
    2: 'from-red-800 to-rose-950',
    3: 'from-teal-800 to-cyan-950',
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url('${module.heroImage}')` }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${gradients[moduleNumber]} opacity-90`} />
        <div className="relative max-w-2xl mx-auto px-6 py-20 text-center text-white">

          <div className="text-5xl mb-4">{module.icon}</div>
          <p className="text-white/50 text-sm font-semibold uppercase tracking-widest mb-2">
            Cybersecurity Essentials — Module {moduleNumber} of 3
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 leading-tight">{module.title}</h1>
          <p className="text-white/70 text-base mb-10">{module.subtitle}</p>

          {/* ── Module 1 ── */}
          {moduleNumber === 1 && (
            <>
              {isLoading && (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  <p className="text-slate-300">Setting up your session…</p>
                </div>
              )}

              {/* Module 1 not yet started — covers both fresh visits and session-restored codes */}
              {!isLoading && !progress.startDate && (
                <div className="max-w-sm mx-auto space-y-5">
                  {/* Show the session-restored code if available, otherwise the locally generated one */}
                  <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
                    <p className="text-blue-200 font-semibold text-sm mb-2">Your lesson code will be:</p>
                    <p className="text-5xl font-extrabold font-mono tracking-widest text-white mb-3">
                      {pendingCode}
                    </p>
                    <p className="text-amber-300 text-sm font-semibold">
                      Write this number in your booklet now. You will need it for Modules 2 and 3.
                    </p>
                    <button
                      onClick={handleRefreshCode}
                      disabled={codeChecking}
                      className="mt-3 text-xs text-blue-300 hover:text-white underline disabled:opacity-50"
                    >
                      {codeChecking ? 'Checking…' : 'Generate a different code'}
                    </button>
                  </div>
                  {/* API error shown here when Start fails (e.g. wrong apiBase URL) */}
                  {apiError && status === 'error' && !showReturning && (
                    <div className="bg-red-900/50 border border-red-500/50 rounded-xl px-4 py-3 text-left">
                      <p className="text-red-300 text-sm font-semibold mb-1">Could not connect to the server</p>
                      <p className="text-red-400 text-xs font-mono break-all">{apiError}</p>
                      <p className="text-slate-400 text-xs mt-2">Check that <code className="text-slate-300">public/.config.json</code> has the correct <code className="text-slate-300">apiBase</code> URL for your server.</p>
                    </div>
                  )}

                  <button
                    onClick={() => onNewStart(pendingCode)}
                    disabled={codeChecking || isLoading}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-colors shadow-lg disabled:opacity-60"
                  >
                    Start Module 1 →
                  </button>

                  {!showReturning ? (
                    <button
                      onClick={() => setShowReturning(true)}
                      className="text-sm text-slate-400 hover:text-slate-200 underline"
                    >
                      Already have a code? Enter it here
                    </button>
                  ) : (
                    <div className="bg-white/10 backdrop-blur rounded-2xl p-5 space-y-3 text-left border border-white/20">
                      <p className="text-blue-200 font-semibold text-sm">Enter your existing code</p>
                      <p className="text-slate-400 text-xs">Use this if you already started Module 1 in a previous session.</p>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={returningInput}
                        onChange={e => { setReturningInput(e.target.value.replace(/\D/g, '').slice(0, 6)); setReturningError(''); }}
                        onKeyDown={e => e.key === 'Enter' && handleReturningSubmit()}
                        placeholder="6-digit code"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 text-2xl text-center font-mono tracking-widest"
                        maxLength={6}
                        autoFocus
                      />
                      {returningError && <p className="text-red-400 text-sm">{returningError}</p>}
                      {apiError && <p className="text-red-400 text-sm bg-red-900/30 rounded-lg px-3 py-2">{apiError}</p>}
                      <button
                        onClick={handleReturningSubmit}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-colors"
                      >
                        Continue →
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Returning student mid-module: code loaded from session, not yet passed */}
              {(isReady || isFound) && studentCode && progress.startDate && !progress.modules[1]?.passed && (
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="bg-white/10 backdrop-blur rounded-2xl p-5 text-left">
                    <p className="text-blue-200 font-semibold mb-1">Welcome back!</p>
                    <p className="text-slate-300 text-sm">Code: <span className="font-mono text-white">{studentCode}</span></p>
                    {lastAccessed && <p className="text-slate-400 text-xs mt-1">Last accessed: {formatDateTime(lastAccessed)}</p>}
                  </div>
                  <button
                    onClick={onContinueModule}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-colors"
                  >
                    Continue Module 1 →
                  </button>
                  <button onClick={onLogout} className="text-xs text-slate-400 hover:text-slate-300 underline">
                    Use a different code
                  </button>
                </div>
              )}
            </>
          )}

          {/* ── Modules 2 & 3 ── */}
          {moduleNumber > 1 && (
            <>
              {!studentCode && !isLoading && (
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="bg-white/10 backdrop-blur rounded-2xl p-5 text-left">
                    <p className="text-blue-200 font-semibold text-sm mb-1">
                      Enter your lesson code from Module {moduleNumber - 1}
                    </p>
                    <p className="text-slate-400 text-xs">This is the 6-digit number from your booklet.</p>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={inputCode}
                    onChange={e => { setInputCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setLocalError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleCodeSubmit()}
                    placeholder="e.g. 847219"
                    className="w-full px-5 py-4 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 text-2xl text-center font-mono tracking-widest"
                    maxLength={6}
                    autoFocus
                  />
                  {(localError || apiError) && (
                    <p className="text-red-400 text-sm bg-red-900/30 rounded-lg px-4 py-3">{localError || apiError}</p>
                  )}
                  <button
                    onClick={handleCodeSubmit}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-colors shadow-lg"
                  >
                    Access Module {moduleNumber} →
                  </button>
                </div>
              )}

              {isLoading && (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  <p className="text-slate-300">Checking your code…</p>
                </div>
              )}

              {(isReady || isFound) && apiError && (
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="bg-red-900/40 border border-red-500/50 backdrop-blur rounded-2xl p-5">
                    <p className="text-red-300 font-semibold text-sm">{apiError}</p>
                  </div>
                  <button onClick={onLogout} className="text-sm text-slate-300 hover:text-white underline">
                    Try a different code
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Module info strip */}
      <div className="bg-slate-800 py-8 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-white font-bold text-lg mb-4 text-center">What you'll cover in this module</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MODULES.find(m => m.id === moduleNumber).sections
              .filter((_, i) => i % Math.ceil(MODULES.find(m => m.id === moduleNumber).sections.length / 3) === 0)
              .slice(0, 3)
              .map(s => (
                <div key={s.id} className="bg-slate-700/60 rounded-xl px-4 py-3 text-slate-300 text-sm">
                  {s.heading}
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Module Complete Screen ─────────────────────────────────────────────────

/**
 * Shown after passing Modules 1 or 2. Displays the student's code and a direct
 * link to the next module so they can move straight on if in the same session.
 */
function ModuleComplete({ moduleNumber, studentCode, quizScore, quizTotal, onLogout, onReview }) {
  const navigate = useNavigate();
  const nextModule = moduleNumber + 1;

  const handleNextModule = () => {
    // Navigate without logging out — sessionStorage retains the code so the
    // next module auto-loads progress and skips the code entry screen entirely.
    navigate(`/module${nextModule}`);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-6 py-16">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-6">
        <div className="text-6xl">🎉</div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Module {moduleNumber} Complete!</h1>
          <p className="text-slate-500 text-sm mt-2">
            Quiz score: {quizScore}/{quizTotal} — well done.
          </p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-5">
          <p className="text-blue-700 font-semibold text-sm mb-2">Your lesson code</p>
          <p className="text-4xl font-extrabold font-mono tracking-widest text-blue-900 mb-3">
            {studentCode}
          </p>
          <p className="text-amber-700 text-sm font-medium bg-amber-50 rounded-lg px-3 py-2">
            Write this in your booklet. You will need it to access Module {nextModule} next lesson.
          </p>
        </div>

        <button
          onClick={handleNextModule}
          className="block w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-xl transition-colors shadow-md"
        >
          Go to Module {nextModule} →
        </button>

        <button
          onClick={onReview}
          className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
        >
          Review Module {moduleNumber}
        </button>
      </div>
    </div>
  );
}

// ─── Helper ─────────────────────────────────────────────────────────────────

/** Formats a MySQL datetime string as dd/mm/yyyy hh:mm. */
function formatDateTime(raw) {
  if (!raw) return '';
  const d = new Date(raw.replace(' ', 'T'));
  if (isNaN(d)) return raw;
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
