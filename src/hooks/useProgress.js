/**
 * @file useProgress.js
 * Custom React hook for reading and writing student progress to localStorage.
 * All persistence is handled here; no other module writes to localStorage directly.
 */

import { useState, useEffect } from 'react';
import { MODULES } from '../data/courseData';

/** @type {string} localStorage key used for all persistence */
const STORAGE_KEY = 'cyberEssentialsProgress';

/**
 * @typedef {Object} ModuleProgress
 * @property {boolean} completed - True once the quiz has been passed
 * @property {number|null} quizScore - Number of correct answers from the last passing attempt, or null
 * @property {number|null} quizTotal - Total questions in the module quiz, or null if not yet attempted
 * @property {boolean} passed - True if the student scored ≥ 60% on the quiz
 */

/**
 * @typedef {Object} ProgressState
 * @property {string|null} firstName - Student's first name entered on the landing page
 * @property {string|null} fullName - Full name entered before certificate generation
 * @property {string|null} startDate - ISO 8601 date string when the course was first started
 * @property {Object.<number, ModuleProgress>} modules - Per-module progress keyed by module id
 */

/** @type {ProgressState} */
const defaultProgress = {
  firstName: null,
  fullName: null,
  startDate: null,
  modules: Object.fromEntries(MODULES.map(m => [m.id, { completed: false, quizScore: null, quizTotal: null, passed: false }]))
};

/**
 * Manages student progress for the Cybersecurity Essentials course.
 *
 * Reads initial state from localStorage on mount and writes back on every change.
 * All helpers are pure with respect to the stored state — they never mutate it directly.
 *
 * @returns {{
 *   progress: ProgressState,
 *   setFirstName: (name: string) => void,
 *   setFullName: (name: string) => void,
 *   startFresh: (name: string) => void,
 *   completeModule: (moduleId: number, score: number, total: number) => boolean,
 *   isModuleUnlocked: (moduleId: number) => boolean,
 *   isModuleComplete: (moduleId: number) => boolean,
 *   getNextIncompleteModule: () => number|null,
 *   allModulesComplete: () => boolean,
 *   getTotalScore: () => number,
 *   getTotalQuestions: () => number,
 *   resetProgress: () => void
 * }}
 */
export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultProgress, ...parsed, modules: { ...defaultProgress.modules, ...parsed.modules } };
      }
    } catch { /* ignore */ }
    return defaultProgress;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  /**
   * Saves the student's first name and records the course start date if not already set.
   * @param {string} name
   */
  const setFirstName = (name) => {
    setProgress(p => ({
      ...p,
      firstName: name.trim(),
      startDate: p.startDate || new Date().toISOString()
    }));
  };

  /**
   * Saves the student's full name for the certificate.
   * @param {string} name
   */
  const setFullName = (name) => {
    setProgress(p => ({ ...p, fullName: name.trim() }));
  };

  /**
   * Records a quiz attempt for a module and marks it passed if the score meets the threshold.
   * The pass mark is 60% (score / total >= 0.6).
   * @param {number} moduleId
   * @param {number} score - Number of correct answers
   * @param {number} total - Total questions in the quiz
   * @returns {boolean} Whether the student passed
   */
  const completeModule = (moduleId, score, total) => {
    const passed = (score / total) >= 0.6;
    setProgress(p => ({
      ...p,
      modules: {
        ...p.modules,
        [moduleId]: { completed: passed, quizScore: score, quizTotal: total, passed }
      }
    }));
    return passed;
  };

  /**
   * Returns true if the student may access the given module.
   * Module 1 is always unlocked; subsequent modules require the previous module to be passed.
   * @param {number} moduleId
   * @returns {boolean}
   */
  const isModuleUnlocked = (moduleId) => {
    if (moduleId === 1) return true;
    return progress.modules[moduleId - 1]?.passed === true;
  };

  /**
   * Returns true if the student has passed the quiz for the given module.
   * @param {number} moduleId
   * @returns {boolean}
   */
  const isModuleComplete = (moduleId) => {
    return progress.modules[moduleId]?.passed === true;
  };

  /**
   * Returns the id of the first module that has not yet been passed, or null if all are complete.
   * @returns {number|null}
   */
  const getNextIncompleteModule = () => {
    for (const m of MODULES) {
      if (!progress.modules[m.id]?.passed) return m.id;
    }
    return null;
  };

  /**
   * Returns true when every module in the course has been passed.
   * @returns {boolean}
   */
  const allModulesComplete = () => {
    return MODULES.every(m => progress.modules[m.id]?.passed === true);
  };

  /**
   * Sums quiz scores across all passed modules.
   * @returns {number}
   */
  const getTotalScore = () => {
    return MODULES.reduce((sum, m) => sum + (progress.modules[m.id]?.quizScore || 0), 0);
  };

  /**
   * Sums the total number of quiz questions across all attempted modules.
   * @returns {number}
   */
  const getTotalQuestions = () => {
    return MODULES.reduce((sum, m) => sum + (progress.modules[m.id]?.quizTotal || 0), 0);
  };

  /** Clears all progress and returns to the default state. */
  const resetProgress = () => {
    setProgress(defaultProgress);
  };

  /**
   * Resets all progress atomically and sets the student's first name in a single state update.
   * Preferred over calling `resetProgress` + `setFirstName` separately to avoid a render between the two.
   * @param {string} name - Student's first name
   */
  const startFresh = (name) => {
    setProgress({
      ...defaultProgress,
      firstName: name.trim(),
      startDate: new Date().toISOString()
    });
  };

  return {
    progress,
    setFirstName,
    setFullName,
    startFresh,
    completeModule,
    isModuleUnlocked,
    isModuleComplete,
    getNextIncompleteModule,
    allModulesComplete,
    getTotalScore,
    getTotalQuestions,
    resetProgress
  };
}
