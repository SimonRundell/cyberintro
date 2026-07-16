/**
 * @file ScenarioResponse.jsx
 * Module 7 exercise — a four-step incident-response scenario presented as a narrative.
 * At each step the student picks the best action from four options; feedback is shown
 * immediately (for both correct and incorrect choices) before they can advance.
 * A summary of all choices is shown at the end before completion is signalled.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {import('../../data/courseData').Exercise} props.data - Exercise config including `scenario` object with `setup` and `steps`
 * @param {Function} props.onComplete - Called after the student has worked through all steps and dismissed the summary
 * @returns {JSX.Element}
 */
export default function ScenarioResponse({ data, onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [history, setHistory] = useState([]);
  const [exerciseDone, setExerciseDone] = useState(false);

  const { scenario } = data;
  const currentStep = scenario.steps[stepIndex];
  const isLast = stepIndex === scenario.steps.length - 1;

  const handleChoose = (opt) => {
    if (chosen !== null) return;
    setChosen(opt);
  };

  const handleNext = () => {
    setHistory(h => [...h, { step: currentStep, chosen }]);
    setChosen(null);
    if (isLast) {
      setExerciseDone(true);
    } else {
      setStepIndex(i => i + 1);
    }
  };

  const correctCount = [...history, chosen ? { step: currentStep, chosen } : null]
    .filter(Boolean)
    .filter(h => h.chosen?.correct).length;

  if (exerciseDone) {
    const total = scenario.steps.length;
    const score = history.filter(h => h.chosen?.correct).length;
    return (
      <div className="space-y-5">
        <div className="text-center py-4">
          <div className="text-5xl mb-2">{score === total ? '🏆' : '📚'}</div>
          <h3 className="text-xl font-bold text-slate-800">Scenario complete!</h3>
          <p className="text-sm text-slate-500 mt-1">You made the right call {score}/{total} times</p>
        </div>
        <div className="space-y-3">
          {history.map((h, i) => (
            <div key={i} className={`rounded-lg px-4 py-3 border text-sm ${h.chosen?.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
              <p className="font-semibold mb-1 text-slate-700">{h.step.question}</p>
              <p className={h.chosen?.correct ? 'text-emerald-700' : 'text-amber-700'}>
                {h.chosen?.correct ? '✓' : '→'} {h.chosen?.text}
              </p>
              <p className="text-xs text-slate-500 mt-1">{h.chosen?.feedback}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <button onClick={onComplete} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">
            Done — scroll down to continue →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Scenario setup */}
      <div className="bg-slate-800 text-white rounded-xl px-5 py-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">The situation</p>
        <p className="text-sm leading-relaxed">{scenario.setup}</p>
      </div>

      {/* Step progress */}
      <div className="flex items-center gap-2">
        {scenario.steps.map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-2 rounded-full transition-all ${i < stepIndex ? 'bg-emerald-400' : i === stepIndex ? 'bg-blue-500' : 'bg-slate-200'}`}
          />
        ))}
        <span className="text-xs text-slate-400 whitespace-nowrap">Step {stepIndex + 1}/{scenario.steps.length}</span>
      </div>

      {/* Question */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4">
        <p className="font-semibold text-blue-900">{currentStep.question}</p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {currentStep.options.map((opt, i) => {
          const isChosen = chosen === opt;
          const revealed = chosen !== null;
          return (
            <button
              key={i}
              onClick={() => handleChoose(opt)}
              disabled={revealed}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition-all
                ${revealed
                  ? opt.correct
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                    : isChosen
                      ? 'bg-red-100 border-red-400 text-red-800'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 cursor-pointer'
                }`}
            >
              <span className="mr-2">
                {revealed && opt.correct ? '✓' : revealed && isChosen && !opt.correct ? '✗' : `${String.fromCharCode(65 + i)}.`}
              </span>
              {opt.text}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {chosen && (
        <div className={`rounded-lg px-4 py-3 text-sm border ${chosen.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <p className={`font-bold mb-1 ${chosen.correct ? 'text-emerald-700' : 'text-amber-700'}`}>
            {chosen.correct ? '✓ Good call!' : '→ Not the best choice, but here\'s why:'}
          </p>
          <p className={chosen.correct ? 'text-emerald-600' : 'text-amber-600'}>{chosen.feedback}</p>
        </div>
      )}

      {chosen && (
        <div className="text-center">
          <button onClick={handleNext} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
            {isLast ? 'See Summary' : 'Next Step →'}
          </button>
        </div>
      )}
    </div>
  );
}
