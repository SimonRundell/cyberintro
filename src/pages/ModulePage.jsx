/**
 * @file ModulePage.jsx
 * Three-tab view for a single course module: Learn → Exercise → Quiz.
 * Tabs are gated: Exercise unlocks after the Learn tab is dismissed;
 * Quiz unlocks after the exercise calls its onComplete callback.
 * Also contains the QuizStep sub-component which manages per-question state.
 */

import { useState } from 'react';
import InfoBox from '../components/InfoBox';
import ExpandablePanel from '../components/ExpandablePanel';
import VideoPlayer from '../components/VideoPlayer';
import ThreatMatcher from '../components/exercises/ThreatMatcher';
import PasswordStrength from '../components/exercises/PasswordStrength';
import PhishingSpotter from '../components/exercises/PhishingSpotter';
import UrlChecker from '../components/exercises/UrlChecker';
import MalwareSorter from '../components/exercises/MalwareSorter';
import SocialPost from '../components/exercises/SocialPost';
import ScenarioResponse from '../components/exercises/ScenarioResponse';

/**
 * Maps exercise `type` strings from courseData to their React components.
 * Add new exercise types here alongside creating the component file.
 * @type {Object.<string, React.ComponentType<{data: object, onComplete: Function}>>}
 */
const EXERCISE_MAP = {
  ThreatMatcher, PasswordStrength, PhishingSpotter,
  UrlChecker, MalwareSorter, SocialPost, ScenarioResponse
};

/**
 * Plain paragraphs — used when a section has no video.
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
 * Video player followed by a "More info..." accordion containing the paragraphs.
 * Used when a section supplies a video filename.
 * @param {{ section: import('../data/courseData').Section }} props
 */
function SectionWithVideo({ section }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-4">
      <VideoPlayer
        src={section.video}
        subtitles={section.videoSub}
        title={section.videoTitle}
      />
      <div className="border border-slate-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setOpen(o => !o)}
          className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <span>📄</span>
            <span>More info...</span>
          </span>
          <span className="text-slate-400 text-lg leading-none">{open ? '−' : '+'}</span>
        </button>
        {open && (
          <div className="px-4 py-4 space-y-3 border-t border-slate-200">
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-slate-600 leading-relaxed text-[15px]">{p}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Stateful quiz runner shown in the Quiz tab of a module.
 * Presents questions one at a time with immediate feedback.
 * On completion, renders a pass/fail result screen; failing students may retry
 * with the question counter and score reset.
 *
 * @param {Object} props
 * @param {import('../data/courseData').Module} props.module - The current module (provides quiz array)
 * @param {(score: number, total: number) => void} props.onComplete - Called when the student passes
 * @returns {JSX.Element}
 */
function QuizStep({ module, onComplete }) {
  const [qIndex, setQIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const questions = module.quiz;
  const current = questions[qIndex];
  const passed = (score / questions.length) >= 0.6;

  const handleAnswer = (i) => {
    if (chosen !== null) return;
    setChosen(i);
    if (i === current.correct) setScore(s => s + 1);
    else setWrongAnswers(w => [...w, { question: current.question, chosen: current.options[i], correct: current.options[current.correct], explanation: current.explanation }]);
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
            {score}/{questions.length} correct — {passed ? 'Passed!' : `${60 - pct}% short of the 60% pass mark`}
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
            Complete Module & Continue →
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
          <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${((qIndex) / questions.length) * 100}%` }} />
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
 *
 * Tab gating:
 * - Exercise unlocks when the student clicks "I've read this" on the Learn tab.
 * - Quiz unlocks when the exercise component calls `onComplete`.
 *
 * @param {Object} props
 * @param {import('../data/courseData').Module} props.module - Module data to display
 * @param {import('../hooks/useProgress').ProgressState} props.progress - Current student progress
 * @param {(moduleId: number) => void} props.onExerciseComplete - Called when the exercise is finished
 * @param {(moduleId: number, score: number, total: number) => void} props.onModuleComplete
 * @param {() => void} props.onGoHome
 * @param {boolean} props.isLast - True when this is the final module (affects post-completion routing)
 * @returns {JSX.Element}
 */
export default function ModulePage({ module, progress, onExerciseComplete, onModuleComplete, onGoHome, isLast }) {
  const [step, setStep] = useState('learn');
  const [learnDone, setLearnDone] = useState(false);
  const [exerciseDone, setExerciseDone] = useState(false);

  const currentStepIndex = STEPS.indexOf(step);
  const ExerciseComp = EXERCISE_MAP[module.exercise.type];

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
            <span className="text-white/60 text-sm font-medium">Module {module.id} of 7</span>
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

                {section.video ? (
                  <SectionWithVideo section={section} />
                ) : (
                  <SectionText section={section} />
                )}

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
            <div className="mb-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Interactive Exercise</span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">{module.exercise.title}</h2>
              <p className="text-slate-500 text-sm mt-1">{module.exercise.description}</p>
            </div>
            {ExerciseComp && (
              <ExerciseComp
                data={module.exercise}
                onComplete={() => {
                  setExerciseDone(true);
                  onExerciseComplete(module.id);
                  setStep('quiz');
                }}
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
              <p className="text-slate-500 text-sm mt-1">Answer all {module.quiz.length} questions. You need 60% to pass. You can retry as many times as you like.</p>
            </div>
            <QuizStep module={module} onComplete={handleModuleComplete} />
          </div>
        )}
      </div>
    </div>
  );
}
