/**
 * @file UrlChecker.jsx
 * Module 4 exercise — six URLs presented one at a time inside a browser-bar mockup.
 * The student taps Safe or Suspicious; an explanation is shown immediately.
 * All URLs must be evaluated before the results screen and completion button appear.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {import('../../data/courseData').Exercise} props.data - Exercise config including `urls` array
 * @param {Function} props.onComplete - Called after all URLs are evaluated and the student dismisses the results screen
 * @returns {JSX.Element}
 */
export default function UrlChecker({ data, onComplete }) {
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const [exerciseDone, setExerciseDone] = useState(false);

  const current = data.urls[index];

  const handleAnswer = (safe) => {
    if (answered !== null) return;
    setAnswered(safe);
  };

  const handleNext = () => {
    const newResults = [...results, { url: current.url, safe: current.safe, answered }];
    setAnswered(null);
    if (index + 1 >= data.urls.length) {
      setResults(newResults);
      setFinished(true);
    } else {
      setResults(newResults);
      setIndex(i => i + 1);
    }
  };

  const correct = answered === current?.safe;

  if (exerciseDone) return (
    <div className="text-center py-8 space-y-4">
      <div className="text-5xl">🌐</div>
      <h3 className="text-xl font-bold text-emerald-700">URL detective skills: active!</h3>
      <p className="text-slate-600 text-sm">Continue to the quiz to check your safe browsing knowledge.</p>
      <button onClick={onComplete} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">
        Continue to Quiz →
      </button>
    </div>
  );

  if (finished) {
    const score = results.filter(r => r.answered === r.safe).length;
    return (
      <div className="space-y-5">
        <div className="text-center py-4">
          <div className="text-4xl mb-2">{score >= 5 ? '🎯' : score >= 4 ? '👍' : '📚'}</div>
          <h3 className="text-xl font-bold text-slate-800">You got {score}/{results.length} correct</h3>
          <p className="text-sm text-slate-500 mt-1">{score >= 5 ? 'Excellent URL detective work!' : 'Review the explanations below to improve.'}</p>
        </div>
        <div className="space-y-3">
          {results.map((r, i) => (
            <div key={i} className={`rounded-lg px-4 py-3 text-sm border ${r.answered === r.safe ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-start justify-between gap-2 mb-1">
                <code className="text-xs break-all font-mono bg-white px-2 py-0.5 rounded border border-slate-200">{r.url}</code>
                <span className={`shrink-0 font-bold text-xs ${r.answered === r.safe ? 'text-emerald-700' : 'text-red-700'}`}>
                  {r.answered === r.safe ? '✓ Correct' : '✗ Incorrect'}
                </span>
              </div>
              <p className={`text-xs ${r.answered === r.safe ? 'text-emerald-700' : 'text-red-600'}`}>
                This URL is <strong>{r.safe ? 'SAFE' : 'SUSPICIOUS'}</strong>. {data.urls[i].explanation}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <button onClick={() => setExerciseDone(true)} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">
            Continue to Quiz →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>URL {index + 1} of {data.urls.length}</span>
        <div className="flex gap-1">
          {data.urls.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i < index ? 'bg-blue-400' : i === index ? 'bg-blue-600' : 'bg-slate-200'}`} />
          ))}
        </div>
      </div>

      {/* Browser bar mockup */}
      <div className="border-2 border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
          </div>
          <div className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 flex items-center gap-2">
            <span className="text-slate-400 text-sm">🔒</span>
            <code className="text-sm text-slate-700 break-all">{current.url}</code>
          </div>
        </div>
        <div className="bg-white h-24 flex items-center justify-center text-slate-300 text-sm">
          Page contents hidden
        </div>
      </div>

      <p className="text-center font-semibold text-slate-700">Is this URL safe or suspicious?</p>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleAnswer(true)}
          disabled={answered !== null}
          className={`py-4 rounded-xl font-bold text-lg border-2 transition-all
            ${answered === true
              ? correct ? 'bg-emerald-100 border-emerald-500 text-emerald-700' : 'bg-red-100 border-red-400 text-red-700'
              : answered !== null ? 'bg-slate-50 border-slate-200 text-slate-300' : 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-500 cursor-pointer'
            }`}
        >
          ✅ Safe
        </button>
        <button
          onClick={() => handleAnswer(false)}
          disabled={answered !== null}
          className={`py-4 rounded-xl font-bold text-lg border-2 transition-all
            ${answered === false
              ? !correct ? 'bg-emerald-100 border-emerald-500 text-emerald-700' : 'bg-red-100 border-red-400 text-red-700'
              : answered !== null ? 'bg-slate-50 border-slate-200 text-slate-300' : 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100 hover:border-red-500 cursor-pointer'
            }`}
        >
          ⚠️ Suspicious
        </button>
      </div>

      {answered !== null && (
        <div className={`rounded-lg px-4 py-3 text-sm ${correct ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
          <p className={`font-bold mb-1 ${correct ? 'text-emerald-700' : 'text-red-700'}`}>
            {correct ? '✓ Correct!' : '✗ Not quite.'}
          </p>
          <p className={correct ? 'text-emerald-600' : 'text-red-600'}>{current.explanation}</p>
        </div>
      )}

      {answered !== null && (
        <div className="text-center">
          <button onClick={handleNext} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
            {index + 1 >= data.urls.length ? 'See Results' : 'Next URL →'}
          </button>
        </div>
      )}
    </div>
  );
}
