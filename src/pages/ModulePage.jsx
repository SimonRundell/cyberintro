/**
 * @file ModulePage.jsx
 * Single scrollable module view. Each section shows learn content followed
 * immediately by an interactive exercise (on key sections) or a quick-check
 * quiz (on all other sections). The module quiz unlocks at the bottom once
 * all sections are complete.
 */

import { useState, useEffect, useRef } from 'react';
import InfoBox from '../components/InfoBox';
import ExpandablePanel from '../components/ExpandablePanel';
import ThreatMatcher from '../components/exercises/ThreatMatcher';
import PasswordStrength from '../components/exercises/PasswordStrength';
import PhishingSpotter from '../components/exercises/PhishingSpotter';
import UrlChecker from '../components/exercises/UrlChecker';
import MalwareSorter from '../components/exercises/MalwareSorter';
import SocialPost from '../components/exercises/SocialPost';
import ScenarioResponse from '../components/exercises/ScenarioResponse';

/**
 * Maps exercise `type` strings from courseData to their React components.
 * @type {Object.<string, React.ComponentType<{data: object, onComplete: Function}>>}
 */
const EXERCISE_MAP = {
  ThreatMatcher, PasswordStrength, PhishingSpotter,
  UrlChecker, MalwareSorter, SocialPost, ScenarioResponse,
};

/**
 * Inline 2-3 question quick check shown at the bottom of a section.
 * Questions are answered one at a time with immediate feedback. No pass mark —
 * all questions must be answered before onComplete is called.
 *
 * @param {{ questions: object[], onComplete: Function }} props
 */
function QuickCheck({ questions, onComplete }) {
  const [qIndex, setQIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [done, setDone] = useState(false);

  const current = questions[qIndex];

  const handleAnswer = (i) => {
    if (chosen !== null) return;
    setChosen(i);
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      setDone(true);
      onComplete();
    } else {
      setQIndex(i => i + 1);
      setChosen(null);
    }
  };

  if (done) return null;

  return (
    <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
          Quick check
        </p>
        <span className="text-xs text-slate-400">{qIndex + 1} of {questions.length}</span>
      </div>

      <p className="text-sm font-semibold text-slate-800 leading-snug">{current.question}</p>

      <div className="space-y-2">
        {current.options.map((opt, i) => {
          const isChosen = chosen === i;
          const revealed = chosen !== null;
          const isCorrect = i === current.correct;
          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={revealed}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition-all
                ${revealed
                  ? isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-medium'
                    : isChosen
                    ? 'bg-red-50 border-red-300 text-red-800'
                    : 'bg-slate-50 border-slate-100 text-slate-400'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 cursor-pointer'
                }`}
            >
              {revealed && isCorrect && '✓ '}
              {revealed && isChosen && !isCorrect && '✗ '}
              {opt}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <>
          <div className={`text-xs rounded-lg px-4 py-3 border leading-relaxed
            ${chosen === current.correct
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-amber-50 border-amber-200 text-amber-700'
            }`}>
            <span className="font-bold">
              {chosen === current.correct ? '✓ Correct — ' : '✗ Not quite — '}
            </span>
            {current.explanation}
          </div>
          <button
            onClick={handleNext}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors"
          >
            {qIndex + 1 >= questions.length ? 'Complete ✓' : 'Next question →'}
          </button>
        </>
      )}
    </div>
  );
}

/**
 * A single section card showing: learn content, then either an interactive
 * exercise (for key sections) or a quick-check quiz. Calls onComplete once
 * the exercise or quick check is finished.
 *
 * @param {{ section: object, sectionNumber: number, isCompleted: boolean, onComplete: Function }} props
 */
function SectionPanel({ section, sectionNumber, isCompleted, onComplete }) {
  const [exerciseDone, setExerciseDone] = useState(false);
  const ExerciseComp = section.exercise ? EXERCISE_MAP[section.exercise.type] : null;

  return (
    <div className={`bg-white rounded-2xl shadow-sm border transition-colors
      ${isCompleted ? 'border-emerald-200' : 'border-slate-100'} p-6 sm:p-8`}>

      {/* Heading with numbered/tick circle */}
      <div className="flex items-start gap-3 mb-4">
        <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mt-0.5
          ${isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
          {isCompleted ? '✓' : sectionNumber}
        </span>
        <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
      </div>

      {/* Paragraphs */}
      <div className="space-y-3">
        {section.paragraphs.map((p, i) => (
          <p key={i} className="text-slate-600 leading-relaxed text-[15px]">{p}</p>
        ))}
      </div>

      {/* Key points */}
      {section.keyPoints && (
        <div className="mt-5 bg-slate-50 rounded-xl px-5 py-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Key points</p>
          <ul className="space-y-1.5">
            {section.keyPoints.map((kp, ki) => (
              <li key={ki} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-blue-500 mt-0.5 shrink-0">•</span>
                <span>{kp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Info box */}
      {section.infoBox && <InfoBox type={section.infoBox.type} content={section.infoBox.content} />}

      {/* Deeper learning panel */}
      {section.deeperLearning && (
        <ExpandablePanel
          title={section.deeperLearning.title}
          content={section.deeperLearning.content}
          link={section.deeperLearning.link}
        />
      )}

      {/* Interactive exercise (key sections only) */}
      {ExerciseComp && !exerciseDone && (
        <div className="mt-6 pt-6 border-t border-slate-100">
          <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide">
            Interactive Exercise
          </span>
          <h3 className="text-lg font-bold text-slate-900 mt-1 mb-1">{section.exercise.title}</h3>
          <p className="text-slate-500 text-sm mb-4">{section.exercise.description}</p>
          <ExerciseComp
            data={section.exercise}
            onComplete={() => { setExerciseDone(true); onComplete(); }}
          />
        </div>
      )}

      {exerciseDone && (
        <p className="mt-4 text-sm font-semibold text-emerald-700">✓ Exercise complete!</p>
      )}

      {/* Quick check (all other sections) */}
      {section.quickCheck && !isCompleted && (
        <QuickCheck questions={section.quickCheck} onComplete={onComplete} />
      )}

      {/* Completion footer */}
      {isCompleted && (
        <div className="mt-6 pt-5 border-t border-emerald-100 flex items-center gap-2 text-emerald-700 text-sm font-semibold">
          <span>✓</span> Section complete
        </div>
      )}
    </div>
  );
}

/**
 * Module end quiz. Questions shown one at a time with feedback.
 * Pass mark is 5/6 (83%). Unlimited retries.
 *
 * @param {{ module: object, onComplete: (score: number, total: number) => void }} props
 */
function QuizStep({ module, onComplete }) {
  const [qIndex, setQIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const questions = module.quiz;
  const current = questions[qIndex];
  const passThreshold = Math.ceil(questions.length * 5 / 6);
  const passed = score >= passThreshold;

  const handleAnswer = (i) => {
    if (chosen !== null) return;
    setChosen(i);
    if (i === current.correct) {
      setScore(s => s + 1);
    } else {
      setWrongAnswers(w => [...w, {
        question: current.question,
        chosen: current.options[i],
        correct: current.options[current.correct],
        explanation: current.explanation,
      }]);
    }
  };

  const handleNext = () => {
    setChosen(null);
    if (qIndex + 1 >= questions.length) setFinished(true);
    else setQIndex(i => i + 1);
  };

  const handleRetry = () => {
    setQIndex(0); setChosen(null); setScore(0); setFinished(false); setWrongAnswers([]);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="space-y-5">
        <div className={`text-center py-6 rounded-2xl
          ${passed ? 'bg-emerald-50 border-2 border-emerald-300' : 'bg-red-50 border-2 border-red-200'}`}>
          <div className="text-5xl mb-3">{passed ? '🎉' : '📚'}</div>
          <p className={`text-3xl font-extrabold mb-1 ${passed ? 'text-emerald-700' : 'text-red-600'}`}>{pct}%</p>
          <p className={`font-semibold ${passed ? 'text-emerald-700' : 'text-red-600'}`}>
            {score}/{questions.length} correct — {passed ? 'Passed!' : `Need ${passThreshold}/${questions.length} to pass`}
          </p>
          {passed && <p className="text-sm text-emerald-600 mt-2">Module complete! Well done.</p>}
        </div>

        {!passed && wrongAnswers.length > 0 && (
          <div className="space-y-3">
            <p className="font-semibold text-slate-700">Review these answers:</p>
            {wrongAnswers.map((w, i) => (
              <div key={i} className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm">
                <p className="font-medium text-slate-700 mb-1">{w.question}</p>
                <p className="text-red-600">✗ You answered: {w.chosen}</p>
                <p className="text-emerald-700">✓ Correct: {w.correct}</p>
                <p className="text-slate-500 mt-1 text-xs">{w.explanation}</p>
              </div>
            ))}
          </div>
        )}

        {passed ? (
          <button
            onClick={() => onComplete(score, questions.length)}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors text-base"
          >
            Complete Module →
          </button>
        ) : (
          <button
            onClick={handleRetry}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-base"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-500">Question {qIndex + 1} of {questions.length}</span>
        <div className="flex-1 bg-slate-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${(qIndex / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-slate-800 text-white rounded-xl px-5 py-5">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Question {qIndex + 1}</p>
        <p className="text-base font-semibold leading-relaxed">{current.question}</p>
      </div>

      <div className="space-y-3">
        {current.options.map((opt, i) => {
          const isChosen = chosen === i;
          const revealed = chosen !== null;
          const isCorrect = i === current.correct;
          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={revealed}
              className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm transition-all
                ${revealed
                  ? isCorrect ? 'bg-emerald-100 border-emerald-500 text-emerald-800 font-medium'
                    : isChosen ? 'bg-red-100 border-red-400 text-red-800'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 cursor-pointer'
                }`}
            >
              <span className="mr-2 font-semibold text-slate-400">{String.fromCharCode(65 + i)}.</span>
              {revealed && isCorrect && '✓ '}
              {revealed && isChosen && !isCorrect && '✗ '}
              {opt}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <div className={`rounded-lg px-4 py-3 text-sm border
          ${chosen === current.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <p className={`font-bold mb-1 ${chosen === current.correct ? 'text-emerald-700' : 'text-amber-700'}`}>
            {chosen === current.correct ? '✓ Correct!' : '✗ Not quite.'}
          </p>
          <p className={chosen === current.correct ? 'text-emerald-600' : 'text-amber-600'}>
            {current.explanation}
          </p>
        </div>
      )}

      {chosen !== null && (
        <button
          onClick={handleNext}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors"
        >
          {qIndex + 1 >= questions.length ? 'See Results' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}

/**
 * Full module view — single scrollable page.
 * Each section renders its learn content followed by an interactive exercise
 * (for key sections) or a 2-3 question quick check (for all others).
 * The module quiz unlocks at the bottom once all sections are complete.
 *
 * @param {Object} props
 * @param {import('../data/courseData').Module} props.module
 * @param {import('../hooks/useProgress').ProgressState} props.progress
 * @param {(moduleId: number) => void} props.onExerciseComplete
 * @param {(moduleId: number, score: number, total: number) => void} props.onModuleComplete
 * @param {() => void} props.onGoHome
 */
export default function ModulePage({ module, progress, onExerciseComplete, onModuleComplete, onGoHome }) {
  const [completedSections, setCompletedSections] = useState(new Set());
  const [showQuiz, setShowQuiz] = useState(false);
  const exerciseFiredRef = useRef(false);

  const allSectionsDone = completedSections.size >= module.sections.length;

  // Notify the parent that all section exercises are done, once only.
  useEffect(() => {
    if (allSectionsDone && !exerciseFiredRef.current) {
      exerciseFiredRef.current = true;
      onExerciseComplete(module.id);
    }
  }, [allSectionsDone]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSectionComplete = (sectionId) => {
    setCompletedSections(prev => {
      const next = new Set(prev);
      next.add(sectionId);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div
        className="relative bg-cover bg-center h-52 sm:h-64"
        style={{ backgroundImage: `url('${module.heroImage}')` }}
      >
        <div className={`absolute inset-0 bg-gradient-to-r ${module.gradient} opacity-90`} />
        <div className="relative h-full flex flex-col justify-end px-6 py-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{module.icon}</span>
            <span className="text-white/60 text-sm font-medium">Module {module.id} of 3</span>
            <span className="ml-auto text-white/60 text-sm">⏱ {module.duration}</span>
          </div>
          <h1 className="text-white text-2xl sm:text-3xl font-extrabold leading-tight">{module.title}</h1>
          <p className="text-white/70 text-sm mt-1">{module.subtitle}</p>
        </div>
      </div>

      {/* Sticky progress bar */}
      <div className="bg-white border-b border-slate-200 sticky top-[57px] z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <span className="text-sm text-slate-500 shrink-0">
            {completedSections.size}/{module.sections.length} sections
          </span>
          <div className="flex-1 bg-slate-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(completedSections.size / module.sections.length) * 100}%` }}
            />
          </div>
          {allSectionsDone && !showQuiz && (
            <span className="text-sm text-emerald-700 font-semibold shrink-0">Quiz ready!</span>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {module.sections.map((section, i) => (
          <SectionPanel
            key={section.id}
            section={section}
            sectionNumber={i + 1}
            isCompleted={completedSections.has(section.id)}
            onComplete={() => handleSectionComplete(section.id)}
          />
        ))}

        {/* Module quiz — locked until all sections are done */}
        {!showQuiz ? (
          <div className={`bg-white rounded-2xl shadow-sm border p-6 sm:p-8 text-center transition-colors
            ${allSectionsDone ? 'border-blue-200' : 'border-slate-100'}`}>
            {allSectionsDone ? (
              <>
                <div className="text-4xl mb-3">🎓</div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Ready for the Module Quiz?</h2>
                <p className="text-slate-500 text-sm mb-5">
                  {module.quiz.length} questions — you need {Math.ceil(module.quiz.length * 5 / 6)} out of {module.quiz.length} to pass. Unlimited retries.
                </p>
                <button
                  onClick={() => setShowQuiz(true)}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-base transition-colors shadow-md"
                >
                  Start Module Quiz →
                </button>
              </>
            ) : (
              <div className="opacity-40 select-none">
                <div className="text-4xl mb-3">🔒</div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Module Quiz</h2>
                <p className="text-slate-500 text-sm">
                  Complete all {module.sections.length} sections above to unlock.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
            <div className="mb-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Module Quiz</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Test Your Knowledge</h2>
              <p className="text-slate-500 text-sm mt-1">
                Answer all {module.quiz.length} questions. You need {Math.ceil(module.quiz.length * 5 / 6)} out of {module.quiz.length} to pass.
              </p>
            </div>
            <QuizStep
              module={module}
              onComplete={(score, total) => onModuleComplete(module.id, score, total)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
