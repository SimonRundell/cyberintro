/**
 * @file SocialPost.jsx
 * Module 6 exercise — a fake social media post rendered with clickable text segments.
 * Issue segments (school name, specific location/time, friend handle, phone number,
 * home-alone status) highlight red when clicked and show an explanation.
 * Decoy segments look potentially risky but are not genuine overshares; clicking them
 * shows corrective amber feedback without counting toward the score.
 * The exercise completes when all real issues are found.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {import('../../data/courseData').Exercise} props.data - Exercise config including `post` object
 * @param {Function} props.onComplete - Called when all overshares have been identified
 * @returns {JSX.Element}
 */
export default function SocialPost({ data, onComplete }) {
  const [found, setFound] = useState(new Set());
  const [wrongClicks, setWrongClicks] = useState(new Set());
  const [active, setActive] = useState(null);
  const [activeIsDecoy, setActiveIsDecoy] = useState(false);
  const [done, setDone] = useState(false);

  const { post } = data;
  const total = post.issues.length;
  const issueMap = Object.fromEntries(post.issues.map(i => [i.id, i]));
  const decoyMap = Object.fromEntries((post.decoys || []).map(d => [d.id, d]));

  const handleClick = (id) => {
    const issue = issueMap[id];
    const decoy = decoyMap[id];

    if (issue) {
      setActive(issue);
      setActiveIsDecoy(false);
      const next = new Set(found).add(id);
      setFound(next);
      if (next.size === total) {
        setTimeout(() => setDone(true), 800);
      }
    } else if (decoy) {
      setActive(decoy);
      setActiveIsDecoy(true);
      setWrongClicks(w => new Set(w).add(id));
    }
  };

  const isFound = (id) => found.has(id);
  const isIssue = (id) => !!issueMap[id];
  const isDecoy = (id) => !!decoyMap[id];
  const isWrongClick = (id) => wrongClicks.has(id);

  if (done) return (
    <div className="text-center py-8 space-y-4">
      <div className="text-5xl">👣</div>
      <h3 className="text-xl font-bold text-emerald-700">You spotted all {total} overshares!</h3>
      <p className="text-slate-600 text-sm">You know what personal information is safe to share online. Take the quiz to finish.</p>
      <button onClick={onComplete} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">
        Continue to Quiz →
      </button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">Click on anything in this post that <strong>should NOT be shared publicly</strong>.</p>
        <span className="text-sm font-bold text-teal-700 bg-teal-100 px-3 py-1 rounded-full whitespace-nowrap">
          {found.size}/{total} found
        </span>
      </div>

      {/* Fake social media post */}
      <div className="max-w-sm mx-auto border-2 border-slate-200 rounded-2xl overflow-hidden shadow-sm bg-white">
        {/* Profile header */}
        <div className="px-4 py-3 flex items-center gap-3 border-b border-slate-100">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
            {post.avatar}
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">{post.username}</p>
            <p className="text-slate-400 text-xs">{post.handle} · {post.time}</p>
          </div>
          <div className="ml-auto text-slate-300 text-xl">⋯</div>
        </div>

        {/* Post content */}
        <div className="px-4 py-4">
          <p className="text-sm text-slate-800 leading-relaxed">
            {post.segments.map(seg => {
              const clickable = isIssue(seg.id) || isDecoy(seg.id);
              const found = isFound(seg.id);
              const wrongClicked = isWrongClick(seg.id);
              return (
                <span
                  key={seg.id}
                  onClick={() => clickable ? handleClick(seg.id) : undefined}
                  className={`transition-all
                    ${clickable ? 'cursor-pointer rounded px-0.5' : ''}
                    ${found ? 'bg-red-200 text-red-800 line-through' : ''}
                    ${isIssue(seg.id) && !found ? 'hover:bg-red-100' : ''}
                    ${isDecoy(seg.id) && !wrongClicked ? 'hover:bg-amber-50' : ''}
                    ${wrongClicked ? 'bg-amber-100 text-amber-800' : ''}
                  `}
                >
                  {seg.text}
                </span>
              );
            })}
          </p>
        </div>

        {/* Post stats */}
        <div className="px-4 pb-3 flex gap-4 text-slate-400 text-xs border-t border-slate-100 pt-3">
          <span>❤️ 47 likes</span>
          <span>💬 12 comments</span>
          <span>↗ Share</span>
        </div>
      </div>

      {/* Active explanation */}
      {active && (
        <div className={`border rounded-lg px-4 py-3 text-sm ${activeIsDecoy ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
          <p className={`font-semibold mb-1 ${activeIsDecoy ? 'text-amber-700' : 'text-red-700'}`}>
            {activeIsDecoy ? '⚠️ Not quite — ' : '🚩 Overshare: '}{active.label}
          </p>
          <p className={activeIsDecoy ? 'text-amber-600' : 'text-red-600'}>{active.explanation}</p>
        </div>
      )}

      {/* Found list */}
      {found.size > 0 && (
        <div className="text-sm">
          <p className="font-medium mb-2 text-slate-700">Issues found:</p>
          <div className="flex flex-wrap gap-2">
            {post.issues.filter(i => found.has(i.id)).map(i => (
              <span key={i.id} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">✓ {i.label}</span>
            ))}
            {post.issues.filter(i => !found.has(i.id)).map(i => (
              <span key={i.id} className="bg-slate-100 text-slate-400 px-2 py-1 rounded text-xs">? hidden</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
