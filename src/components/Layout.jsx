/**
 * @file Layout.jsx
 * Persistent app shell rendered around every module page.
 * Contains the sticky header (logo, progress bar, student name) and footer.
 * Not used on the Landing or Certificate pages, which handle their own chrome.
 */

import { MODULES } from '../data/courseData';

/** @returns {JSX.Element} Small shield SVG used in the header */
function ShieldIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 2L4 7v9c0 7.4 5.1 14.3 12 16 6.9-1.7 12-8.6 12-16V7L16 2z" fill="#3b82f6" />
      <path d="M12 16l3 3 6-6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Persistent shell rendered around every module page.
 *
 * @param {Object} props
 * @param {JSX.Element} props.children - Module page content
 * @param {import('../hooks/useProgress').ProgressState} props.progress - Current student progress
 * @param {Function} props.onGoHome - Callback to navigate back to the landing page
 * @param {number} props.currentModuleId - Active module id, used to compute header state
 * @returns {JSX.Element}
 */
export default function Layout({ children, progress, onGoHome, currentModuleId }) {
  const completedCount = MODULES.filter(m => progress.modules[m.id]?.passed).length;
  const pct = Math.round((completedCount / MODULES.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button
            onClick={onGoHome}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <ShieldIcon />
            <div className="hidden sm:block text-left">
              <div className="font-bold text-sm leading-tight">Cybersecurity Essentials</div>
              <div className="text-xs text-slate-400">Computing Course</div>
            </div>
          </button>

          <div className="flex items-center gap-4 flex-1 justify-end">
            {progress.studentCode && (
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">
                  {progress.studentCode[0].toUpperCase()}
                </div>
                <span className="text-sm text-slate-300 font-mono">{progress.studentCode}</span>
              </div>
            )}
            <div className="flex items-center gap-2 min-w-[120px]">
              <div className="text-xs text-slate-400 whitespace-nowrap">{completedCount}/{MODULES.length}</div>
              <div className="flex-1 bg-slate-700 rounded-full h-2 w-24">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="text-xs text-slate-400">{pct}%</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-500 text-xs text-center py-3">
        Cybersecurity Essentials · Year 9 · For educational use
      </footer>
    </div>
  );
}
