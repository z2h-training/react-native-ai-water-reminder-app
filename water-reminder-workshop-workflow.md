# Water Reminder Workshop Workflow

## Workshop Title

**Build a Water Reminder Mobile App with AI (No Coding Needed) — React Native Vibe Coding**

## Audience

Beginners (no mobile app background required)

## Duration

90 minutes (can be shortened to 60)

---

## Learning Outcomes

By the end, participants will be able to:

1. Build a simple React Native app using AI prompts
2. Create screens and navigation without writing much code manually
3. Store user data locally
4. Add reminder logic and notification basics
5. Improve UI/UX with AI-assisted iteration

---

## Agenda (90 minutes)

### 1) Intro + Setup (10 min)

- What is vibe coding?
- App demo: Water Reminder
- Tools overview:
  - VS Code
  - Expo / React Native
  - AI assistant (Copilot/Chat)

### 2) Define MVP Scope (10 min)

MVP features:

- Add daily water goal (e.g., 2000ml)
- Quick add buttons (+100ml, +250ml, +500ml)
- Daily progress bar
- Reminder toggle + interval (e.g., every 60 min)
- Daily reset at midnight

### 3) Prompt-Driven Build (35 min)

- Generate project scaffold
- Create 3 screens:
  - Home (today’s progress)
  - History (last 7 days)
  - Settings (goal + reminders)
- Add local storage (AsyncStorage)
- Add reminder scheduling (Expo Notifications)

### 4) UI Polish with AI (15 min)

- Improve spacing, typography, button hierarchy
- Add friendly empty states and success messages
- Add dark/light theme switch (optional if time)

### 5) Test + Debug + Demo (10 min)

- Test on simulator/device
- Validate reminder flow
- Quick bug-fix prompts

### 6) Wrap-up + Next Steps (10 min)

- Recap architecture
- Stretch ideas:
  - Smart AI hydration tips
  - Weather-based goal suggestions
  - Apple Health / Google Fit integration

---

## Suggested Live Prompt Sequence

1. **Scaffold app**
   "Create an Expo React Native app with bottom tabs: Home, History, Settings. Keep UI minimal and beginner-friendly."

2. **Home screen**
   "Build a Home screen for a Water Reminder app with daily goal, consumed amount, progress bar, and quick add buttons +100ml +250ml +500ml."

3. **Storage**
   "Persist daily goal and daily consumed water using AsyncStorage. Reset consumed amount when date changes."

4. **Settings**
   "Create Settings screen with fields: daily goal (ml), reminders on/off, reminder interval (minutes). Save to local storage."

5. **Notifications**
   "Using Expo Notifications, schedule recurring local notifications based on interval when reminders are enabled."

6. **History**
   "Track last 7 days total water intake and show simple bars/list."

7. **Polish**
   "Improve layout, spacing, and accessibility labels. Keep design clean and mobile-friendly."

---

## Demo Script (Short)

1. Set goal to 2000ml
2. Add +250ml twice
3. Show progress update
4. Turn reminders on (60 min)
5. Open history and explain daily tracking
6. Explain where AI helped at each stage

---

## Common Beginner Issues + Fix Prompts

- **State not updating:**
  "Refactor state updates to avoid stale state and ensure progress updates immediately."

- **Notification duplication:**
  "Cancel previous scheduled notifications before scheduling new ones."

- **Data resets incorrectly:**
  "Store date key with intake data and only reset when day changes."

- **UI breaks on small screens:**
  "Make layout responsive using flex and safe area; avoid fixed widths."

---

## Optional 60-Minute Version

- Intro/setup: 8 min
- MVP build: 30 min
- Notifications: 10 min
- Demo and Q&A: 12 min

---

## Workshop Deliverables

- Running mobile app (Expo)
- Core features working locally
- Prompt library for future projects
- Clear roadmap for version 2
