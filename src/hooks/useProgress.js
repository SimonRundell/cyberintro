import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { MODULES } from '../data/courseData';

const SESSION_KEY = 'cyberStudentCode';

// const TAG = '[useProgress]'; // uncomment to enable trace logging

/** Generates a random 6-digit numeric student code. */
export function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

const defaultModules = Object.fromEntries(
  MODULES.map(m => [m.id, { exerciseDone: false, completed: false, quizScore: null, quizTotal: null, passed: false }])
);

const defaultProgress = {
  studentCode: null,
  fullName: null,
  startDate: null,
  modules: { ...defaultModules },
};

/**
 * @param {string} apiBase - Base URL for the PHP REST API (e.g. "http://localhost/api")
 */
export function useProgress(apiBase) {
  const [progress, setProgress] = useState(defaultProgress);
  const [status, setStatus] = useState('idle'); // 'idle'|'loading'|'found'|'ready'|'error'
  const [apiError, setApiError] = useState(null);
  const [lastAccessed, setLastAccessed] = useState(null);

  // Prevents the save effect from firing when we first load data from the API.
  const skipNextSaveRef = useRef(false);

  // console.log(`${TAG} render — status=${status} code=${progress.studentCode} apiBase=${apiBase}`);

  // On mount: restore the session if a code was saved this browser session.
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    // console.log(`${TAG} mount — sessionStorage key="${saved}"`);
    if (saved) {
      // console.log(`${TAG} auto-loading session code "${saved}"`);
      _load(saved, false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist to the API whenever progress changes, except on the initial load.
  useEffect(() => {
    if (skipNextSaveRef.current) {
      // console.log(`${TAG} save skipped (initial load flag set)`);
      skipNextSaveRef.current = false;
      return;
    }
    if (!progress.studentCode) {
      // console.log(`${TAG} save skipped — no studentCode yet`);
      return;
    }
    // console.log(`${TAG} progress changed — triggering save`, progress);
    _save(progress);
  }, [progress]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * @param {string}  code
   * @param {boolean} confirm - When true, pause at 'found' for returning students.
   */
  async function _load(code, confirm = false) {
    // console.log(`${TAG} _load START code="${code}" confirm=${confirm} apiBase=${apiBase}`);
    setStatus('loading');
    setApiError(null);
    try {
      const url = `${apiBase}/load.php`;
      // console.log(`${TAG} GET ${url}?code=${code}`);
      const { data } = await axios.get(url, { params: { code } });
      // console.log(`${TAG} _load response:`, data);

      skipNextSaveRef.current = true;
      const merged = {
        ...defaultProgress,
        ...(data.progress || {}),
        studentCode: code,
        modules: { ...defaultModules, ...(data.progress?.modules || {}) },
      };
      // console.log(`${TAG} merged progress:`, merged);
      setProgress(merged);
      sessionStorage.setItem(SESSION_KEY, code);

      if (confirm && data.progress !== null) {
        setLastAccessed(data.lastAccessed ?? null);
        // console.log(`${TAG} _load → status=found (returning student)`);
        setStatus('found');
      } else {
        // console.log(`${TAG} _load → status=ready`);
        setStatus('ready');
      }
      return true;
    } catch (err) {
      const msg = err.response?.data?.error ?? err.message ?? 'Could not connect to the server.';
      console.error('[useProgress] _load FAILED:', msg, err);
      setApiError(msg);
      setStatus('error');
      return false;
    }
  }

  async function _save(prog) {
    if (!prog.studentCode) return;
    const payload = {
      code: prog.studentCode,
      progress: { startDate: prog.startDate, modules: prog.modules },
    };
    const url = `${apiBase}/save.php`;
    // console.log(`${TAG} _save POST ${url}`, payload);
    try {
      const { data } = await axios.post(url, payload);
      // console.log(`${TAG} _save response:`, data);
      void data;
    } catch (err) {
      console.error('[useProgress] _save FAILED:', err.response?.data?.error ?? err.message, err);
    }
  }

  /** Load (or create) progress for the given school-issued code. */
  const initialize = (code) => {
    // console.log(`${TAG} initialize("${code}")`);
    return _load(code.trim(), true);
  };

  /** Move from 'found' to 'ready' after the student confirms their identity. */
  const proceed = () => {
    // console.log(`${TAG} proceed()`);
    setStatus('ready');
  };

  /** Record the course start date on the student's first lesson. */
  const startCourse = () => {
    // console.log(`${TAG} startCourse()`);
    setProgress(p => ({ ...p, startDate: p.startDate || new Date().toISOString() }));
  };

  /** Save the full name the student enters before certificate generation. */
  const setFullName = (name) => {
    setProgress(p => ({ ...p, fullName: name.trim() }));
  };

  /** Record that the student finished the interactive exercise for a module. */
  const completeExercise = (moduleId) => {
    // console.log(`${TAG} completeExercise(moduleId=${moduleId})`);
    setProgress(p => ({
      ...p,
      modules: {
        ...p.modules,
        [moduleId]: { ...p.modules[moduleId], exerciseDone: true },
      },
    }));
  };

  /**
   * Record a quiz attempt. Returns true if the student passed (5/6 or better).
   */
  const completeModule = (moduleId, score, total) => {
    const passed = score / total >= 5 / 6;
    // console.log(`${TAG} completeModule(moduleId=${moduleId}, score=${score}, total=${total}) → passed=${passed}`);
    setProgress(p => ({
      ...p,
      modules: {
        ...p.modules,
        [moduleId]: { ...p.modules[moduleId], completed: passed, quizScore: score, quizTotal: total, passed },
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

  /**
   * Check whether a code is already registered in the database.
   * Returns true if taken, false if free (or if the API is unreachable).
   * @param {string} code
   * @returns {Promise<boolean>}
   */
  const checkCode = async (code) => {
    const url = `${apiBase}/check.php`;
    // console.log(`${TAG} checkCode("${code}") GET ${url}`);
    try {
      const { data } = await axios.get(url, { params: { code } });
      // console.log(`${TAG} checkCode response:`, data);
      return !!data.exists;
    } catch (err) {
      // console.warn(`${TAG} checkCode failed — assuming free:`, err.message);
      void err;
      return false;
    }
  };

  /** Clear the session without touching the database record. */
  const logout = () => {
    // console.log(`${TAG} logout()`);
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
    lastAccessed,
    initialize,
    proceed,
    startCourse,
    completeExercise,
    setFullName,
    completeModule,
    isModuleUnlocked,
    isModuleComplete,
    getNextIncompleteModule,
    allModulesComplete,
    getTotalScore,
    getTotalQuestions,
    checkCode,
    logout,
  };
}
