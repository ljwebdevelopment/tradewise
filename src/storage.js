const prefix = "tradewise:";

export function loadState(key, fallback) {
  try {
    const stored = localStorage.getItem(prefix + key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function saveState(key, value) {
  localStorage.setItem(prefix + key, JSON.stringify(value));
}

export const defaultProgress = {
  completedLessons: [],
  quizScores: {},
  unlockedLevel: 0,
};

export const defaultPortfolio = {
  cash: 10000,
  holdings: {},
  history: [],
  realizedPnl: 0,
};
