import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { MODULES } from '../data/courseData';

const API_BASE = import.meta.env.VITE_API_BASE ?? '/api';
const SESSION_KEY = 'cyberStudentCode';

const defaultModules = Object.fromEntries(
  MODULES.map(m => [m.id, { completed: false, quizScore: null, quizTotal: null, passed: false }])
);

const defaultProgress = {
  studentCode: null,
  fullName: null,
  startDate: null,
  modules: { ...defaultModules },
};

export function useProgress() {
  const [progress, setProgress] = useState(defaultProgress);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'ready' | 'error'
  const [apiError, setApiError] = useState(null);

  // Prevents the save effect from firing when we first load data from the API.
  const skipNextSaveRef = useRef(false);

  // On mount: restore the session if a code was saved this browser session.
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) _load(saved);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist to the API whenever progress changes, except on the initial load.
  useEffect(() => {
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    if (!progress.studentCode) return;
    _save(progress);
  }, [progress]); // eslint-disable-line react-hooks/exhaustive-deps

  async function _load(code) {
    setStatus('loading');
    setApiError(null);
    try {
      const { data } = await axios.get(`${API_BASE}/load.php`, { params: { code } });
      skipNextSaveRef.current = true;
      setProgress({
        ...defaultProgress,
        ...(data.progress || {}),
        studentCode: code,
        modules: { ...defaultModules, ...(data.progress?.modules || {}) },
      });
      sessionStorage.setItem(SESSION_KEY, code);
      setStatus('ready');
      return true;
    } catch (err) {
      setApiError(err.response?.data?.error ?? 'Could not connect to the server.');
      setStatus('error');
      return false;
    }
  }

  async function _save(prog) {
    if (!prog.studentCode) return;
    try {
      await axios.post(`${API_BASE}/save.php`, {
        code: prog.studentCode,
        progress: {
          fullName:  prog.fullName,
          startDate: prog.startDate,
          modules:   prog.modules,
        },
      });
    } catch {
      // Silent — saves are best-effort; student work is not lost mid-session.
    }
  }

  /** Load (or create) progress for the given school-issued code. */
  const initialize = (code) => _load(code.trim());

  /** Record the course start date on the student's first lesson. */
  const startCourse = () => {
    setProgress(p => ({ ...p, startDate: p.startDate || new Date().toISOString() }));
  };

  /** Save the full name the student enters before certificate generation. */
  const setFullName = (name) => {
    setProgress(p => ({ ...p, fullName: name.trim() }));
  };

  /**
   * Record a quiz attempt.  Returns true if the student passed (≥ 60%).
   */
  const completeModule = (moduleId, score, total) => {
    const passed = score / total >= 0.6;
    setProgress(p => ({
      ...p,
      modules: {
        ...p.modules,
        [moduleId]: { completed: passed, quizScore: score, quizTotal: total, passed },
      },
    }));
    return passed;
  };

  const isModuleUnlocked = (moduleId) => {
    if (moduleId === 1) return true;
    return progress.modules[moduleId - 1]?.passed === true;
  };

  const isModuleComplete = (moduleId) => progress.modules[moduleId]?.passed === true;

  const getNextIncompleteModule = () => {
    for (const m of MODULES) {
      if (!progress.modules[m.id]?.passed) return m.id;
    }
    return null;
  };

  const allModulesComplete = () => MODULES.every(m => progress.modules[m.id]?.passed === true);

  const getTotalScore = () =>
    MODULES.reduce((sum, m) => sum + (progress.modules[m.id]?.quizScore || 0), 0);

  const getTotalQuestions = () =>
    MODULES.reduce((sum, m) => sum + (progress.modules[m.id]?.quizTotal || 0), 0);

  /** Clear the session without touching the database record. */
  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    skipNextSaveRef.current = true;
    setProgress(defaultProgress);
    setStatus('idle');
    setApiError(null);
  };

  return {
    progress,
    status,
    apiError,
    initialize,
    startCourse,
    setFullName,
    completeModule,
    isModuleUnlocked,
    isModuleComplete,
    getNextIncompleteModule,
    allModulesComplete,
    getTotalScore,
    getTotalQuestions,
    logout,
  };
}
