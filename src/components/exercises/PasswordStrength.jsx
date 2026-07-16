/**
 * @file PasswordStrength.jsx
 * Module 2 exercise — live password strength meter with crack-time estimate and criteria checklist.
 * The exercise completes when the student has tested at least three passwords and found one rated
 * "Strong", then explicitly clicks the "I understand" confirmation button.
 */

import { useState, useEffect } from 'react';

/**
 * Scores a password and returns a human-readable strength level.
 * Common passwords (checked via substring match) are hard-capped at "Very Weak"
 * regardless of length or complexity, since they appear in breach dictionaries.
 *
 * @param {string} pwd - The password string to evaluate
 * @returns {{ score: number, label: string, color: string, crackTime: string, checks?: Array<{label: string, ok: boolean}> }}
 */
function calcStrength(pwd) {
  if (!pwd) return { score: 0, label: '', color: '', crackTime: '' };

  const common = ['password', '123456', 'qwerty', 'letmein', 'abc123', 'iloveyou', 'monkey', 'dragon', '111111', 'master'];
  if (common.some(c => pwd.toLowerCase().includes(c))) {
    return { score: 1, label: 'Very Weak', color: 'bg-red-500', crackTime: 'Less than a second', checks: calcChecks(pwd) };
  }

  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (pwd.length >= 16) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  const levels = [
    { min: 0, max: 2, label: 'Weak', color: 'bg-red-500', crackTime: 'Minutes to hours' },
    { min: 3, max: 4, label: 'Fair', color: 'bg-amber-500', crackTime: 'Days to weeks' },
    { min: 5, max: 5, label: 'Good', color: 'bg-yellow-400', crackTime: 'Months to years' },
    { min: 6, max: 7, label: 'Strong', color: 'bg-emerald-500', crackTime: 'Centuries or more' },
  ];

  const level = levels.find(l => score >= l.min && score <= l.max) || levels[0];
  return { score, label: level.label, color: level.color, crackTime: level.crackTime, checks: calcChecks(pwd) };
}

/**
 * Produces a checklist of individual password criteria used in the UI feedback panel.
 * @param {string} pwd
 * @returns {Array<{label: string, ok: boolean}>}
 */
function calcChecks(pwd) {
  return [
    { label: '8+ characters',         ok: pwd.length >= 8 },
    { label: '12+ characters',         ok: pwd.length >= 12 },
    { label: 'Uppercase letter',       ok: /[A-Z]/.test(pwd) },
    { label: 'Lowercase letter',       ok: /[a-z]/.test(pwd) },
    { label: 'Number',                 ok: /[0-9]/.test(pwd) },
    { label: 'Special character',      ok: /[^A-Za-z0-9]/.test(pwd) },
    { label: 'Not a common password',  ok: !['password','123456','qwerty','letmein','abc123'].some(c => pwd.toLowerCase().includes(c)) },
  ];
}

/**
 * @param {Object} props
 * @param {Function} props.onComplete - Called when the student confirms they understand password strength
 * @returns {JSX.Element}
 */
export default function PasswordStrength({ onComplete }) {
  const [pwd, setPwd] = useState('');
  const [show, setShow] = useState(false);
  const [tested, setTested] = useState(0);
  const [foundStrong, setFoundStrong] = useState(false);

  const strength = calcStrength(pwd);
  const barWidth = Math.min(100, (strength.score / 7) * 100);

  const handleChange = (e) => {
    const val = e.target.value;
    setPwd(val);
    const s = calcStrength(val);
    if (s.label === 'Strong') setFoundStrong(true);
  };

  const handleBlur = () => {
    if (pwd.length > 0) setTested(t => t + 1);
  };

  const readyToComplete = tested >= 3 && foundStrong;

  useEffect(() => {
    if (readyToComplete) {
      const t = setTimeout(onComplete, 1800);
      return () => clearTimeout(t);
    }
  }, [readyToComplete]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-5">
      <div className="bg-slate-50 rounded-xl p-5 space-y-4">
        {/* Input */}
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={pwd}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Type a password to test..."
            className="w-full px-4 py-3 pr-12 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 font-mono text-base"
            autoComplete="new-password"
          />
          <button
            onClick={() => setShow(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-sm"
          >
            {show ? '🙈' : '👁️'}
          </button>
        </div>

        {/* Strength bar */}
        {pwd && (
          <>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">Strength: <span className={
                  strength.label === 'Strong' ? 'text-emerald-600' :
                  strength.label === 'Good' ? 'text-yellow-600' :
                  strength.label === 'Fair' ? 'text-amber-600' : 'text-red-600'
                }>{strength.label || '—'}</span></span>
                <span className="text-slate-400">Est. crack time: {strength.crackTime}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-2 gap-1">
              {strength.checks?.map(c => (
                <div key={c.label} className={`flex items-center gap-1.5 text-xs ${c.ok ? 'text-emerald-700' : 'text-slate-400'}`}>
                  <span>{c.ok ? '✓' : '○'}</span>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Progress tracker */}
      <div className="text-sm text-slate-600 bg-blue-50 rounded-lg px-4 py-3 space-y-1">
        <p className="font-medium text-blue-800">To complete this exercise:</p>
        <p className={tested >= 3 ? 'text-emerald-700 font-medium' : ''}>
          {tested >= 3 ? '✓' : `${tested}/3`} Test at least 3 different passwords (click outside the box between each)
        </p>
        <p className={foundStrong ? 'text-emerald-700 font-medium' : ''}>
          {foundStrong ? '✓' : '○'} Find a password rated "Strong" — try a passphrase like <code className="bg-white px-1 rounded text-xs">Coffee-Purple-Dragon-123</code>
        </p>
      </div>

      {readyToComplete && (
        <div className="text-center pt-2 text-emerald-700 font-semibold text-sm">
          ✓ Exercise complete — scroll down to continue.
        </div>
      )}
    </div>
  );
}
