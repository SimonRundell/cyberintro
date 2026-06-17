/**
 * @file ThreatMatcher.jsx
 * Module 1 exercise — click-to-match four cyber threat types with their descriptions.
 * Descriptions are shuffled on first render. Correct matches turn green and lock;
 * wrong attempts briefly flash the description card red before resetting the selection.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {import('../../data/courseData').Exercise} props.data - Exercise config including `pairs` array
 * @param {Function} props.onComplete - Called with no arguments when all pairs are correctly matched
 * @returns {JSX.Element}
 */
export default function ThreatMatcher({ data, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState({});
  const [shake, setShake] = useState(null);
  const [done, setDone] = useState(false);

  const shuffled = [...data.pairs].sort(() => Math.random() - 0.5);
  const [descriptions] = useState(shuffled);

  const handleThreat = (id) => {
    if (matched[id]) return;
    setSelected(prev => prev === id ? null : id);
  };

  const handleDesc = (id) => {
    if (!selected) return;
    if (id === selected) {
      const next = { ...matched, [id]: true };
      setMatched(next);
      setSelected(null);
      if (Object.keys(next).length === data.pairs.length) {
        setDone(true);
      }
    } else {
      setShake(id);
      setTimeout(() => setShake(null), 500);
      setSelected(null);
    }
  };

  return (
    <div className="space-y-6">
      {done ? (
        <div className="text-center py-8 space-y-4">
          <div className="text-5xl">🎉</div>
          <h3 className="text-xl font-bold text-emerald-700">Well done! All matched correctly.</h3>
          <p className="text-slate-600 text-sm">You correctly identified all four cyber threats. Now test your knowledge with the quiz.</p>
          <button
            onClick={onComplete}
            className="mt-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors"
          >
            Continue to Quiz →
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-600 bg-slate-100 rounded-lg px-4 py-3">
            <strong>Click a threat name</strong> on the left, then <strong>click its matching description</strong> on the right.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Left: threats */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Threat Types</p>
              {data.pairs.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleThreat(p.id)}
                  disabled={!!matched[p.id]}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 font-semibold text-sm transition-all
                    ${matched[p.id]
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-800 cursor-default'
                      : selected === p.id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-[1.02]'
                        : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700'
                    }`}
                >
                  {matched[p.id] && <span className="mr-2">✓</span>}
                  {p.threat}
                </button>
              ))}
            </div>

            {/* Right: descriptions (shuffled) */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Descriptions</p>
              {descriptions.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleDesc(p.id)}
                  disabled={!!matched[p.id]}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 text-sm transition-all
                    ${matched[p.id]
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-800 cursor-default'
                      : shake === p.id
                        ? 'bg-red-100 border-red-400 text-red-700 animate-pulse'
                        : selected
                          ? 'bg-white border-blue-300 hover:border-blue-500 hover:bg-blue-50 text-slate-700 cursor-pointer'
                          : 'bg-white border-slate-200 text-slate-500 cursor-default'
                    }`}
                >
                  {matched[p.id] && <span className="mr-2">✓</span>}
                  {p.description}
                </button>
              ))}
            </div>
          </div>
          {selected && (
            <p className="text-center text-sm text-blue-600 font-medium">
              Now click the matching description on the right →
            </p>
          )}
        </>
      )}
    </div>
  );
}
