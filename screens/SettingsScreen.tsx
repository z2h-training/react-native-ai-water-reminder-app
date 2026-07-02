import React, { useCallback, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { loadAppState, updateAppState } from '../storage/storageService';
import { cancelAllWaterReminders, requestNotificationPermissions, scheduleWaterReminders } from '../services/notificationService';
import { AppState, ReminderInterval, REMINDER_INTERVALS } from '../types';

export default function SettingsScreen() {
  const [appState, setAppState] = useState<AppState | null>(null);
  const [goalInput, setGoalInput] = useState('');
  const [goalError, setGoalError] = useState('');

  useEffect(() => {
    loadAppState().then((s) => {
      setAppState(s);
      setGoalInput(String(s.dailyGoalMl));
    });
  }, []);

  // ── Validation ──────────────────────────────────────────────────────────────
  function validateGoal(raw: string): number | null {
    const n = parseInt(raw, 10);
    if (isNaN(n) || n < 500 || n > 6000) {
      setGoalError('Goal must be between 500 and 6000 ml.');
      return null;
    }
    setGoalError('');
    return n;
  }

  // ── Save ────────────────────────────────────────────────────────────────────
  async function handleSave() {
    if (!appState) return;

    const goal = validateGoal(goalInput);
    if (goal === null) return;

    // Build the candidate state before touching storage
    let nextState: AppState = { ...appState, dailyGoalMl: goal };

    try {
      // Sync notifications before persisting so we can downgrade remindersEnabled
      // if permission is denied — all in a single storage write.
      if (nextState.remindersEnabled) {
        const granted = await requestNotificationPermissions();
        if (!granted) {
          nextState = { ...nextState, remindersEnabled: false };
          Alert.alert('Permission Denied', 'Notification permission was not granted. Reminders have been disabled.');
        } else {
          await scheduleWaterReminders(nextState.reminderIntervalMin);
        }
      } else {
        await cancelAllWaterReminders();
      }

      // Single storage write with the final resolved state
      const saved = await updateAppState(nextState);
      setAppState(saved);

      if (nextState.remindersEnabled) {
        Alert.alert('Saved', 'Your settings have been saved!');
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to save settings. Please try again.');
    }
  }

  // ── Toggle reminders ────────────────────────────────────────────────────────
  // useCallback: stable reference avoids Switch re-rendering on unrelated state changes.
  const handleToggleReminders = useCallback((value: boolean) => {
    setAppState((prev) => (prev ? { ...prev, remindersEnabled: value } : prev));
  }, []);

  // ── Interval picker ─────────────────────────────────────────────────────────
  // useCallback: stable reference avoids all interval chips re-rendering on each keystroke
  // in the goal input above.
  const handleSelectInterval = useCallback((interval: ReminderInterval) => {
    setAppState((prev) => (prev ? { ...prev, reminderIntervalMin: interval } : prev));
  }, []);

  if (!appState) {
    return (
      <View style={styles.center}>
        <Text>Loading…</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
      <Text style={styles.heading}>Settings</Text>

      {/* Daily Goal */}
      <Text style={styles.label} accessibilityLabel='Daily water goal input'>
        Daily Goal (ml)
      </Text>
      <TextInput
        style={[styles.input, goalError ? styles.inputError : undefined]}
        value={goalInput}
        onChangeText={(t) => {
          setGoalInput(t);
          validateGoal(t);
        }}
        keyboardType='numeric'
        returnKeyType='done'
        accessibilityLabel='Daily goal in millilitres'
        placeholder='e.g. 2000'
      />
      {!!goalError && <Text style={styles.errorText}>{goalError}</Text>}

      {/* Reminders Toggle */}
      <View style={styles.row}>
        <Text style={styles.label}>Enable Reminders</Text>
        <Switch value={appState.remindersEnabled} onValueChange={handleToggleReminders} accessibilityLabel='Toggle water reminders' />
      </View>

      {/* Interval Picker */}
      {appState.remindersEnabled && (
        <>
          <Text style={styles.label}>Reminder Interval</Text>
          <View style={styles.intervalRow}>
            {REMINDER_INTERVALS.map((interval) => {
              const active = appState.reminderIntervalMin === interval;
              return (
                <TouchableOpacity
                  key={interval}
                  style={[styles.intervalChip, active && styles.intervalChipActive]}
                  onPress={() => handleSelectInterval(interval)}
                  accessibilityLabel={`${interval} minutes interval`}
                  accessibilityRole='button'
                >
                  <Text style={[styles.intervalChipText, active && styles.intervalChipTextActive]}>{interval} min</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      )}

      {/* Save */}
      <TouchableOpacity
        style={[styles.saveButton, !!goalError && styles.saveButtonDisabled]}
        onPress={handleSave}
        disabled={!!goalError}
        accessibilityRole='button'
        accessibilityLabel='Save settings'
      >
        <Text style={styles.saveLabel}>Save Settings</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: {
    padding: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#D0D0D0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 4,
    color: '#1A1A2E',
  },
  inputError: {
    borderColor: '#E05C5C',
  },
  errorText: {
    color: '#E05C5C',
    fontSize: 13,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  intervalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 28,
  },
  intervalChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#D0D0D0',
  },
  intervalChipActive: {
    backgroundColor: '#4A90D9',
    borderColor: '#4A90D9',
  },
  intervalChipText: {
    color: '#555',
    fontWeight: '600',
  },
  intervalChipTextActive: {
    color: '#fff',
  },
  saveButton: {
    backgroundColor: '#4A90D9',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#A8C9EC',
  },
  saveLabel: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
