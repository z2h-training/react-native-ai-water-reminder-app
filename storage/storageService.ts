import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, DailyRecord } from '../types';
import { todayKey } from '../utils/date';

// ─── Storage Keys ─────────────────────────────────────────────────────────────

const KEYS = {
  APP_STATE: '@water_reminder:app_state',
  HISTORY: '@water_reminder:history',
} as const;

// ─── Default State ────────────────────────────────────────────────────────────

/** Always computed fresh so dateKey is never stale after midnight. */
function defaultState(): AppState {
  return {
    dailyGoalMl: 2000,
    todayIntakeMl: 0,
    dateKey: todayKey(),
    remindersEnabled: false,
    reminderIntervalMin: 60,
  };
}

// ─── App State ────────────────────────────────────────────────────────────────

/** Load full app state from AsyncStorage with safe fallbacks. */
export async function loadAppState(): Promise<AppState> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.APP_STATE);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    // Merge with defaults so new fields are never undefined
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

/** Persist full app state to AsyncStorage. */
export async function saveAppState(state: AppState): Promise<void> {
  await AsyncStorage.setItem(KEYS.APP_STATE, JSON.stringify(state));
}

/** Update a subset of app state without overwriting unrelated fields. */
export async function updateAppState(partial: Partial<AppState>): Promise<AppState> {
  const current = await loadAppState();
  const updated: AppState = { ...current, ...partial };
  await saveAppState(updated);
  return updated;
}

// ─── History ──────────────────────────────────────────────────────────────────

/** Load the full history array (most recent first). */
export async function loadRecentHistory(days = 7): Promise<DailyRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.HISTORY);
    if (!raw) return [];
    const all = JSON.parse(raw) as DailyRecord[];
    return all.slice(0, days);
  } catch {
    return [];
  }
}

/**
 * Prepend a completed day's record to history.
 * Keeps entries sorted descending by date and caps at 90 days.
 */
export async function appendHistory(record: DailyRecord): Promise<void> {
  try {
    const existing = await loadRecentHistory(90);
    // Avoid duplicate entries for the same date
    const filtered = existing.filter((r) => r.date !== record.date);
    const updated = [record, ...filtered].slice(0, 90);
    await AsyncStorage.setItem(KEYS.HISTORY, JSON.stringify(updated));
  } catch {
    // Non-critical — silently ignore write failures
  }
}

/** Remove all history records without touching the rest of app state. */
export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.HISTORY);
}

// ─── Daily Rollover ───────────────────────────────────────────────────────────

/**
 * If today's date doesn't match the stored dateKey, archive yesterday's intake
 * into history and reset today's intake to 0.
 * Returns the (possibly updated) app state.
 */
export async function checkAndRollover(state: AppState): Promise<AppState> {
  const today = todayKey();
  if (state.dateKey === today) return state;

  // Archive the previous day
  if (state.todayIntakeMl > 0) {
    await appendHistory({ date: state.dateKey, totalMl: state.todayIntakeMl });
  }

  const rolled: AppState = { ...state, dateKey: today, todayIntakeMl: 0 };
  await saveAppState(rolled);
  return rolled;
}
