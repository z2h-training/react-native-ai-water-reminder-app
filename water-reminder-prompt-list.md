# Water Reminder App — Prompt List

Use these prompts with Copilot Chat/AI assistant while building your React Native + Expo + TypeScript app.

## 1) Project Setup

### Prompt 1 — Scaffold app

You are a senior React Native engineer. Create an Expo app structure for a **Water Reminder** app using TypeScript. Include folders for `screens`, `components`, `services`, `utils`, `types`, and `storage`.

### Prompt 2 — Install dependencies

List exact npm commands to install dependencies for this app: React Navigation (bottom tabs), AsyncStorage, Expo Notifications, and a progress bar package. Include TypeScript-related packages/types where needed and keep versions compatible with Expo.

### Prompt 3 — Base navigation

Create bottom tab navigation with 3 screens: Home, History, Settings. Use TypeScript and define a typed `RootTabParamList`. Keep the UI minimal and clean.

---

## 2) Core Home Screen (MVP)

### Prompt 4 — Home UI

Build a Home screen showing:

- Daily goal in ml
- Current consumed water in ml
- Progress bar with percentage
- Quick add buttons: +100ml, +250ml, +500ml
- Reset button for current day
  Use functional components, React hooks, and typed props/state.

### Prompt 5 — Progress logic

Implement a reusable typed helper function that calculates hydration progress percentage from consumed and goal values. Clamp output between 0 and 100.

### Prompt 6 — Reusable quick-add component

Create a reusable `QuickAddButton` component in TypeScript that takes typed props: `amount`, `label`, and `onPress`.

---

## 3) Local Storage + Daily Reset

### Prompt 7 — Persist app state

Use AsyncStorage to persist typed app state:

- daily goal
- reminder enabled flag
- reminder interval
- today’s intake
- date key (YYYY-MM-DD)
  On app load, restore state safely with fallbacks and typed parsing/guards.

### Prompt 8 — Daily rollover

Implement logic: if stored date key is not today, move yesterday total into history and reset today’s intake to 0.

### Prompt 9 — Storage service

Refactor storage read/write logic into a typed `storageService` module with small async functions and shared interfaces/types.

---

## 4) Settings Screen

### Prompt 10 — Settings UI

Create a Settings screen in TypeScript with:

- numeric input for daily goal (ml)
- reminders toggle
- interval picker (30, 60, 90, 120 min)
- save button with success feedback

### Prompt 11 — Input validation

Add validation rules:

- Goal must be between 500 and 6000 ml
- Show friendly error messages
- Prevent save when invalid

### Prompt 12 — Better UX

Improve Settings UX with keyboard handling, spacing, and accessibility labels for all controls, using typed event handlers.

---

## 5) Notifications (Expo)

### Prompt 13 — Notification permissions

Integrate Expo Notifications permission flow. If denied, show a friendly message and disable scheduling.

### Prompt 14 — Schedule reminders

Create a typed function that schedules repeating local notifications based on selected interval in minutes.

### Prompt 15 — Prevent duplicates

Before scheduling new reminders, cancel all previously scheduled water reminders to avoid duplicates.

### Prompt 16 — Reminder copywriting

Give me 10 short and friendly hydration reminder messages suitable for notification body text.

---

## 6) History Screen

### Prompt 17 — History data model

Design typed interfaces/types for a simple local history model for last 7 days: `date` + `totalMl`.

### Prompt 18 — History UI

Build a History screen showing last 7 days as a clean list with:

- date
- consumed ml
- progress vs goal
  Add empty-state text for new users.

### Prompt 19 — Weekly summary

Add a small weekly summary card: average daily intake, best day, and streak count (optional simple streak).

---

## 7) AI Features (Optional)

### Prompt 20 — Personalized tip generator

Create a typed function that generates hydration tips based on user progress (`behind` / `onTrack` / `ahead`).

### Prompt 21 — Time-of-day suggestion

Generate smart suggestions like “Drink 250ml now” based on time of day and remaining goal.

### Prompt 22 — Gentle coaching tone

Rewrite all app messages in a friendly, encouraging tone.

---

## 8) UI Polish

### Prompt 23 — Design pass

Refactor styles for a modern, minimal mobile look. Improve spacing, hierarchy, and button consistency without over-designing.

### Prompt 24 — Dark mode-ready structure

Refactor style constants so colors are centralized in typed theme objects and ready for future dark mode support.

### Prompt 25 — Microcopy cleanup

Review all labels, button text, and alerts. Make wording shorter and clearer.

---

## 9) Testing + Debugging Prompts

### Prompt 26 — Test checklist

Generate a manual QA checklist for this app: first install, persistence, reminders, daily reset, and history behavior.

### Prompt 27 — Bug hunt

Review this TypeScript screen code and identify potential bugs, race conditions, and state-update issues. Suggest minimal fixes.

### Prompt 28 — Performance cleanup

Find unnecessary re-renders and optimize with `useMemo`, `useCallback`, or component extraction only where useful.

### Prompt 29 — Error handling

Add robust try/catch and user-safe error messages for storage and notification operations.

### Prompt 30 — Seed retroactive history

Add a developer-only utility function `seedFakeHistory(days: number)` in `storageService.ts` that writes `n` days of realistic fake `DailyRecord` entries into AsyncStorage (random intake between 1200–3000 ml, today minus 1 through today minus n). Call it once from a temporary button on the History screen so history data can be tested without waiting for real daily rollovers.

### Prompt 31 — Inject today into history view

The History screen only shows rolled-over days, so today's live intake is invisible there. Add today's in-progress record at the top of the history list: load `AppState` alongside `loadRecentHistory`, build a synthetic `DailyRecordView` for today (date = `todayKey()`, totalMl = `todayIntakeMl`, goal = `dailyGoalMl`), and prepend it to the list with a visual "Today" label so the user can see the current day alongside past days.

### Prompt 32 — Force rollover for testing

Add a `__forceRollover()` helper in `storageService.ts` that sets `dateKey` to yesterday's date in AsyncStorage without changing any other state. Wire it to a temporary "Simulate New Day" button on the Home screen (visible only when `__DEV__` is true) so the daily-rollover logic can be triggered on demand without changing the device date.

### Prompt 33 — Clear all history

Add a "Clear History" option to the Settings screen that deletes all stored history records from AsyncStorage while leaving the rest of app state (goal, reminders, today's intake) untouched. Use a confirmation `Alert` before wiping. Add a `clearHistory()` function to `storageService.ts` that removes only the `@water_reminder:history` key. After clearing, surface a brief success message and navigate or refresh so the History screen updates immediately.

---

## 10) Workshop / Demo Prompts

### Prompt 30 — Explain as instructor

Explain this code in simple workshop language: what problem it solves, how state flows, and what to customize.

### Prompt 31 — Live coding rescue

I’m teaching live and this code fails with [PASTE ERROR]. Give me the most likely cause and fastest safe fix.

### Prompt 32 — Stretch goals

Suggest 5 stretch features for Water Reminder, ordered by easiest to hardest.

---

## Fast Meta Prompt (Use Anytime)

You are helping me build a React Native Expo TypeScript app called Water Reminder.
Constraints:

- Keep code simple and readable
- Use functional components and hooks
- Use strict TypeScript with clear interfaces and no `any` unless absolutely necessary
- Avoid over-engineering
- Keep files modular
- Include short comments only when necessary
  When you propose changes, provide:

1. what to change,
2. updated code,
3. why it helps.
