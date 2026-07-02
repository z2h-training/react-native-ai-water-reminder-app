// ─── Navigation ─────────────────────────────────────────────────────────────

export type RootTabParamList = {
  Home: undefined;
  History: undefined;
  Settings: undefined;
};

// ─── App State ───────────────────────────────────────────────────────────────

/** The full persisted app state stored in AsyncStorage. */
export interface AppState {
  /** User's daily water goal in millilitres. */
  dailyGoalMl: number;
  /** Water consumed today in millilitres. */
  todayIntakeMl: number;
  /** YYYY-MM-DD key used to detect day rollover. */
  dateKey: string;
  /** Whether repeating reminders are enabled. */
  remindersEnabled: boolean;
  /** Reminder interval in minutes. */
  reminderIntervalMin: ReminderInterval;
}

// ─── Settings ────────────────────────────────────────────────────────────────

export type ReminderInterval = 30 | 60 | 90 | 120;

export const REMINDER_INTERVALS: ReminderInterval[] = [30, 60, 90, 120];

// ─── History ─────────────────────────────────────────────────────────────────

/** A single completed day's hydration record. */
export interface DailyRecord {
  /** YYYY-MM-DD */
  date: string;
  /** Total millilitres consumed that day. */
  totalMl: number;
}

/** History record enriched with the goal for display purposes. */
export interface DailyRecordView extends DailyRecord {
  goalMl: number;
}

// ─── Notifications ───────────────────────────────────────────────────────────

export type HydrationStatus = 'behind' | 'onTrack' | 'ahead';
