import { createContext, useContext, useState, useCallback } from 'react';

const defaultState = {
  target: 9,
  listening: { mockTests: [] },   // [{total, correct, date}]
  reading:   { mockTests: [] },   // [{total, correct, date}]
  writing:   { scoreLogs: [] },   // [{score, date}]
  speaking:  { scoreLogs: [] },   // [{score, date}]
};

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('ielts-tracker');
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    // migrate old format that had assessedScore instead of scoreLogs
    const migrated = { ...defaultState, ...parsed };
    if (!migrated.writing.scoreLogs)  migrated.writing  = { scoreLogs: [] };
    if (!migrated.speaking.scoreLogs) migrated.speaking = { scoreLogs: [] };
    return migrated;
  } catch {
    return defaultState;
  }
}

function saveToStorage(state) {
  localStorage.setItem('ielts-tracker', JSON.stringify(state));
}

const TrackerContext = createContext(null);

export function TrackerProvider({ children }) {
  const [tracker, setTracker] = useState(loadFromStorage);

  const update = useCallback((updater) => {
    setTracker(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveToStorage(next);
      return next;
    });
  }, []);

  /** Add a mock test entry for L or R */
  const addMockTest = useCallback((module, total, correct) => {
    update(prev => ({
      ...prev,
      [module]: {
        ...prev[module],
        mockTests: [
          ...(prev[module].mockTests || []),
          { total: Number(total), correct: Number(correct), date: new Date().toISOString() }
        ],
      },
    }));
  }, [update]);

  /** Remove a mock test entry */
  const removeMockTest = useCallback((module, index) => {
    update(prev => ({
      ...prev,
      [module]: {
        ...prev[module],
        mockTests: prev[module].mockTests.filter((_, i) => i !== index),
      },
    }));
  }, [update]);

  /** Add a score log entry for W or S (0–9) */
  const addScoreLog = useCallback((module, score) => {
    const s = parseFloat(score);
    if (isNaN(s) || s < 0 || s > 9) return;
    update(prev => ({
      ...prev,
      [module]: {
        ...prev[module],
        scoreLogs: [
          ...(prev[module].scoreLogs || []),
          { score: s, date: new Date().toISOString() }
        ],
      },
    }));
  }, [update]);

  /** Remove a score log entry */
  const removeScoreLog = useCallback((module, index) => {
    update(prev => ({
      ...prev,
      [module]: {
        ...prev[module],
        scoreLogs: prev[module].scoreLogs.filter((_, i) => i !== index),
      },
    }));
  }, [update]);

  /** Get latest logged score for W or S */
  const getLatestScore = useCallback((module) => {
    const logs = tracker[module]?.scoreLogs || [];
    return logs.length > 0 ? logs[logs.length - 1].score : null;
  }, [tracker]);

  /**
   * Progress % for each module:
   * L/R: avg accuracy across all mock tests
   * W/S: (latest logged score / 9) * 100
   */
  const getProgress = useCallback((module) => {
    const data = tracker[module];
    if (module === 'listening' || module === 'reading') {
      const tests = data.mockTests || [];
      if (tests.length === 0) return 0;
      const totalCorrect = tests.reduce((s, t) => s + t.correct, 0);
      const totalQs      = tests.reduce((s, t) => s + t.total, 0);
      return totalQs > 0 ? Math.round((totalCorrect / totalQs) * 100) : 0;
    }
    if (module === 'writing' || module === 'speaking') {
      const logs = data.scoreLogs || [];
      if (logs.length === 0) return 0;
      const latest = logs[logs.length - 1].score;
      return Math.round((latest / 9) * 100);
    }
    return 0;
  }, [tracker]);

  const overallProgress = Math.round(
    ['listening', 'reading', 'writing', 'speaking'].reduce((s, m) => s + getProgress(m), 0) / 4
  );

  return (
    <TrackerContext.Provider value={{
      tracker,
      addMockTest,
      removeMockTest,
      addScoreLog,
      removeScoreLog,
      getLatestScore,
      getProgress,
      overallProgress,
    }}>
      {children}
    </TrackerContext.Provider>
  );
}

export function useTracker() {
  const ctx = useContext(TrackerContext);
  if (!ctx) throw new Error('useTracker must be used within TrackerProvider');
  return ctx;
}
