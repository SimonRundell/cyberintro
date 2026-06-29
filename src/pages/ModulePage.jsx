/**
 * @file ModulePage.jsx
 * Three-tab view for a single course module: Learn → Exercise(s) → Quiz.
 * Tabs are gated: Exercise unlocks after the Learn tab is dismissed;
 * Quiz unlocks after all exercises in the chain call their onComplete callback.
 * Also contains the QuizStep sub-component which manages per-question state.
 */

import { useState } from 'react';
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
  UrlChecker, MalwareSorter, SocialPost, ScenarioResponse
};

/**
 * Plain paragraph text for a section.
 * @param {{ section: import('../data/courseData').Section }} props
 */
function SectionText({ section }) {
  return (
    <div className="space-y-3">
      {section.paragraphs.map((p, i) => (
        <p key={i} className="text-slate-600 leading-relaxed text-[15px]">{p}</p>
      ))}
    </div>
  );
}

/**
 * Stateful quiz runner shown in the Quiz tab.
 * Presents questions one at a time with immediate feedback.
 * Pass mark is 5/6 (83%). Students may retry unlimited times.
 *
 * @param {Object} props
 * @param {import('../data/courseData').Module} props.module
 * @param {(score: number, total: number) => void} props.onComplete
 */
function QuizStep({ module, onComplete }) {
  const [qIndex, setQIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const questions = module.quiz;
  const current = questions[qIndex];
  const passThreshold = Math.ceil(questions.length * 5 / 6); // 5 out of 6
  const passed = score >= passThreshold;

  const handleAnswer = (i) => {
    if (chosen !== null) return;
    setChosen(i);
    if (i === current.correct) setScore(s => s + 1);
    else setWrongAnswers(w => [...w, {
      question: current.question,
      chosen: current.options[i],
      correct: current.options[current.correct],
      explanation: current.explanation
    }]);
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
        <div className={`text-center py-6 rounded-2xl ${passed ? 'bg-emerald-50 border-2 border-emerald-300' : 'bg-red-50 border-2 border-red-200'}`}>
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
          <button onClick={() => onComplete(score, questions.length)} className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors text-base">
            Complete Module →
          </button>
        ) : (
          <button onClick={handleRetry} className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-base">
            Try Again
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Progress */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-500">Question {qIndex + 1} of {questions.length}</span>
        <div className="flex-1 bg-slate-200 rounded-full h-2">
          <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${(qIndex / questions.length) * 100}%` }} />
        </div>
      </div>

      {/* Question */}
      <div className="bg-slate-800 text-white rounded-xl px-5 py-5">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Question {qIndex + 1}</p>
        <p className="text-base font-semibold leading-relaxed">{current.question}</p>
      </div>

      {/* Options */}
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

      {/* Explanation */}
      {chosen !== null && (
        <div className={`rounded-lg px-4 py-3 text-sm border ${chosen === current.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <p className={`font-bold mb-1 ${chosen === current.correct ? 'text-emerald-700' : 'text-amber-700'}`}>
            {chosen === current.correct ? '✓ Correct!' : '✗ Not quite.'}
          </p>
          <p className={chosen === current.correct ? 'text-emerald-600' : 'text-amber-600'}>{current.explanation}</p>
        </div>
      )}

      {chosen !== null && (
        <button onClick={handleNext} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors">
          {qIndex + 1 >= questions.length ? 'See Results' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}

const STEPS = ['learn', 'exercise', 'quiz'];
const STEP_LABELS = ['📚 Learn', '🎯 Exercise', '❓ Quiz'];

/**
 * Full module view with three gated tabs: Learn, Exercise and Quiz.
 * The Exercise tab chains through all exercises in module.exercises sequentially.
 *
 * @param {Object} props
 * @param {import('../data/courseData').Module} props.module
 * @param {import('../hooks/useProgress').ProgressState} props.progress
 * @param {(moduleId: number) => void} props.onExerciseComplete
 * @param {(moduleId: number, score: number, total: number) => void} props.onModuleComplete
 * @param {() => void} props.onGoHome
 */
export default function ModulePage({ module, progress, onExerciseComplete, onModuleComplete, onGoHome }) {
  const [step, setStep] = useState('learn');
  const [learnDone, setLearnDone] = useState(false);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [exerciseDone, setExerciseDone] = useState(false);

  const exercises = module.exercises;
  const currentExercise = exercises[exerciseIndex];
  const ExerciseComp = EXERCISE_MAP[currentExercise?.type];

  const handleSingleExerciseComplete = () => {
    if (exerciseIndex + 1 < exercises.length) {
      setExerciseIndex(i => i + 1);
    } else {
      setExerciseDone(true);
      onExerciseComplete(module.id);
      setStep('quiz');
    }
  };

  const handleModuleComplete = (score, total) => {
    onModuleComplete(module.id, score, total);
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

      {/* Step tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-[57px] z-30">
        <div className="max-w-4xl mx-auto px-4 flex">
          {STEPS.map((s, i) => {
            const accessible = i === 0 || (i === 1 && learnDone) || (i === 2 && exerciseDone);
            const active = step === s;
            return (
              <button
                key={s}
                onClick={() => accessible && setStep(s)}
                disabled={!accessible}
                className={`flex-1 py-3.5 text-sm font-semibold border-b-2 transition-all
                  ${active ? 'border-blue-600 text-blue-600' : accessible ? 'border-transparent text-slate-600 hover:text-blue-500' : 'border-transparent text-slate-300 cursor-not-allowed'}`}
              >
                {STEP_LABELS[i]}
                {i === 1 && !learnDone && <span className="ml-1 text-slate-300">🔒</span>}
                {i === 2 && !exerciseDone && <span className="ml-1 text-slate-300">🔒</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* LEARN STEP */}
        {step === 'learn' && (
          <div className="space-y-8">
            {module.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-4">{section.heading}</h2>
                <SectionText section={section} />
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
                {section.infoBox && <InfoBox type={section.infoBox.type} content={section.infoBox.content} />}
                {section.deeperLearning && (
                  <ExpandablePanel
                    title={section.deeperLearning.title}
                    content={section.deeperLearning.content}
                    link={section.deeperLearning.link}
                  />
                )}
              </div>
            ))}

            {!learnDone ? (
              <div className="text-center">
                <button
                  onClick={() => { setLearnDone(true); setStep('exercise'); }}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-base transition-colors shadow-md"
                >
                  I've read this — Start the Exercise 🎯
                </button>
              </div>
            ) : (
              <div className="text-center">
                <button
                  onClick={() => setStep('exercise')}
                  className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-xl transition-colors"
                >
                  Go to Exercise →
                </button>
              </div>
            )}
          </div>
        )}

        {/* EXERCISE STEP */}
        {step === 'exercise' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
            {exercises.length > 1 && (
              <div className="mb-4 flex items-center gap-2">
                {exercises.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full transition-colors ${i < exerciseIndex ? 'bg-emerald-500' : i === exerciseIndex ? 'bg-blue-500' : 'bg-slate-200'}`}
                  />
                ))}
                <span className="text-xs text-slate-500 whitespace-nowrap ml-2">
                  {exerciseIndex + 1} of {exercises.length}
                </span>
              </div>
            )}
            <div className="mb-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Interactive Exercise</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">{currentExercise.title}</h2>
              <p className="text-slate-500 text-sm mt-1">{currentExercise.description}</p>
            </div>
            {ExerciseComp && (
              <ExerciseComp
                data={currentExercise}
                onComplete={handleSingleExerciseComplete}
              />
            )}
          </div>
        )}

        {/* QUIZ STEP */}
        {step === 'quiz' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
            <div className="mb-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Module Quiz</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">Test Your Knowledge</h2>
              <p className="text-slate-500 text-sm mt-1">
                Answer all {module.quiz.length} questions. You need {Math.ceil(module.quiz.length * 5 / 6)} out of {module.quiz.length} to pass. You can retry as many times as you like.
              </p>
            </div>
            <QuizStep module={module} onComplete={handleModuleComplete} />
          </div>
        )}
      </div>
    </div>
  );
}
