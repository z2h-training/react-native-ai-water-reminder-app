import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// ─── Notification Handler ─────────────────────────────────────────────────────

/** Configure how notifications appear while the app is in the foreground. */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// ─── Friendly Reminder Messages ───────────────────────────────────────────────

const REMINDER_MESSAGES = [
  'Time to hydrate! Drink a glass of water 💧',
  'Small sip, big difference. Stay hydrated!',
  'Your body is 60% water — keep it topped up!',
  'Hey, water break! You deserve it. 🥤',
  'Hydration check! How are you doing?',
  "Don't forget to drink water. Future you says thanks!",
  'Feeling sluggish? Water is your best friend right now.',
  "It's been a while — grab a glass of water!",
  'Gentle nudge: time for some H₂O!',
  'Stay sharp, stay hydrated. Drink up!',
] as const;

function randomMessage(): string {
  return REMINDER_MESSAGES[Math.floor(Math.random() * REMINDER_MESSAGES.length)];
}

// ─── Permissions ──────────────────────────────────────────────────────────────

/**
 * Request notification permissions.
 * Returns `true` if granted, `false` otherwise.
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('water-reminders', {
      name: 'Water Reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// ─── Scheduling ───────────────────────────────────────────────────────────────

/**
 * Schedule a repeating water reminder every `intervalMinutes` minutes.
 * Cancels any previously scheduled reminders first to avoid duplicates.
 */
export async function scheduleWaterReminders(intervalMinutes: number): Promise<void> {
  await cancelAllWaterReminders();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Water Reminder 💧',
      body: randomMessage(),
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: intervalMinutes * 60,
      repeats: true,
    },
  });
}

/**
 * Cancel all scheduled water reminder notifications.
 */
export async function cancelAllWaterReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
