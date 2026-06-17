/**
 * @file PhishingSpotter.jsx
 * Module 3 exercise — a rendered fake email with clickable red-flag elements.
 * Students must find all issues (sender address, subject, generic greeting, deadline,
 * suspicious link, threatening language) before the exercise marks itself complete.
 * Decoy elements look plausible but are not genuine red flags; clicking them shows
 * corrective feedback without counting toward the score.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {import('../../data/courseData').Exercise} props.data - Exercise config including `email` object with `body`, `issues`, and `decoys` arrays
 * @param {Function} props.onComplete - Called when all issues have been found
 * @returns {JSX.Element}
 */
export default function PhishingSpotter({ data, onComplete }) {
  const [found, setFound] = useState(new Set());
  const [wrongClicks, setWrongClicks] = useState(new Set());
  const [active, setActive] = useState(null);
  const [activeIsDecoy, setActiveIsDecoy] = useState(false);
  const [done, setDone] = useState(false);

  const total = data.email.issues.length;
  const issueMap = Object.fromEntries(data.email.issues.map(i => [i.selector, i]));
  const decoyMap = Object.fromEntries((data.email.decoys || []).map(d => [d.selector, d]));

  const handleClick = (selector) => {
    const issue = issueMap[selector];
    const decoy = decoyMap[selector];

    if (issue) {
      setActive(issue);
      setActiveIsDecoy(false);
      const next = new Set(found).add(issue.id);
      setFound(next);
      if (next.size === total) {
        setTimeout(() => setDone(true), 800);
      }
    } else if (decoy) {
      setActive(decoy);
      setActiveIsDecoy(true);
      setWrongClicks(w => new Set(w).add(decoy.id));
    }
  };

  const isFound = (selector) => {
    const issue = issueMap[selector];
    return issue && found.has(issue.id);
  };

  const isIssue = (selector) => !!issueMap[selector];
  const isDecoy = (selector) => !!decoyMap[selector];
  const isWrongClick = (selector) => {
    const decoy = decoyMap[selector];
    return decoy && wrongClicks.has(decoy.id);
  };

  if (done) return (
    <div className="text-center py-8 space-y-4">
      <div className="text-5xl">🕵️</div>
      <h3 className="text-xl font-bold text-emerald-700">Excellent! You found all {total} red flags.</h3>
      <p className="text-slate-600 text-sm">You can now spot a phishing email. Take the quiz to test your wider knowledge.</p>
      <button onClick={onComplete} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">
        Continue to Quiz →
      </button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">Click on anything suspicious in the email below. <strong>Clue: there are {total} real issues to find.</strong></p>
        <span className="text-sm font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full whitespace-nowrap">
          {found.size}/{total} found
        </span>
      </div>

      {/* Fake email client */}
      <div className="border-2 border-slate-200 rounded-xl overflow-hidden shadow-sm">
        {/* Email toolbar */}
        <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
          <span className="ml-2 text-xs text-slate-500 font-medium">My Inbox</span>
        </div>

        {/* Email headers */}
        <div className="bg-white px-5 py-4 border-b border-slate-100 space-y-2">
          <div className="flex flex-wrap items-start gap-x-2 text-sm">
            <span className="text-slate-400 w-14 shrink-0">From:</span>
            <span
              onClick={() => handleClick('header-from')}
              className={`font-medium cursor-pointer px-1 rounded transition-all select-none
                ${isFound('header-from') ? 'bg-red-200 text-red-800 line-through' : 'hover:bg-red-100 hover:text-red-700'}`}
            >
              {data.email.fromDisplay} &lt;{data.email.from}&gt;
            </span>
          </div>
          <div className="flex flex-wrap items-start gap-x-2 text-sm">
            <span className="text-slate-400 w-14 shrink-0">Subject:</span>
            <span
              onClick={() => handleClick('header-subject')}
              className={`font-semibold cursor-pointer px-1 rounded transition-all select-none
                ${isFound('header-subject') ? 'bg-red-200 text-red-800 line-through' : 'hover:bg-red-100 hover:text-red-700'}`}
            >
              {data.email.subject}
            </span>
          </div>
          <div className="flex items-center gap-x-2 text-sm">
            <span className="text-slate-400 w-14">Date:</span>
            <span
              onClick={() => handleClick('header-date')}
              className={`cursor-pointer px-1 rounded transition-all select-none
                ${isWrongClick('header-date') ? 'bg-amber-100 text-amber-800' : 'text-slate-500 hover:bg-amber-50'}`}
            >
              {data.email.date}
            </span>
          </div>
        </div>

        {/* Email body */}
        <div className="bg-white px-5 py-5 space-y-3 font-sans">
          <div className="text-slate-800 leading-relaxed space-y-3">
            {data.email.body.map(seg => (
              <p
                key={seg.id}
                onClick={() => (isIssue(seg.id) || isDecoy(seg.id)) ? handleClick(seg.id) : undefined}
                className={`text-sm leading-relaxed transition-all
                  ${(isIssue(seg.id) || isDecoy(seg.id)) ? 'cursor-pointer rounded px-1' : ''}
                  ${isFound(seg.id) ? 'bg-red-200 text-red-800 line-through' : ''}
                  ${isIssue(seg.id) && !isFound(seg.id) ? 'hover:bg-amber-50' : ''}
                  ${isDecoy(seg.id) && !isWrongClick(seg.id) ? 'hover:bg-amber-50' : ''}
                  ${isWrongClick(seg.id) ? 'bg-amber-100 text-amber-800' : ''}
                `}
              >
                {seg.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Feedback tooltip */}
      {active && (
        <div className={`border rounded-lg px-4 py-3 text-sm ${activeIsDecoy ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
          <p className={`font-semibold mb-1 ${activeIsDecoy ? 'text-amber-700' : 'text-red-700'}`}>
            {activeIsDecoy ? '⚠️ Not quite — ' : '🚩 Red flag: '}{active.label}
          </p>
          <p className={activeIsDecoy ? 'text-amber-600' : 'text-red-600'}>{active.explanation}</p>
        </div>
      )}

      {/* Found list */}
      {found.size > 0 && (
        <div className="text-sm text-slate-600">
          <p className="font-medium mb-2 text-slate-700">Issues found so far:</p>
          <div className="flex flex-wrap gap-2">
            {data.email.issues.filter(i => found.has(i.id)).map(i => (
              <span key={i.id} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">✓ {i.label}</span>
            ))}
            {data.email.issues.filter(i => !found.has(i.id)).map(i => (
              <span key={i.id} className="bg-slate-100 text-slate-400 px-2 py-1 rounded text-xs">? hidden</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
