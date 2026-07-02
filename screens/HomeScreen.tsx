import React, { useCallback, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { HydrationProgressBar } from '../components/HydrationProgressBar';
import { QuickAddButton } from '../components/QuickAddButton';
import { checkAndRollover, loadAppState, saveAppState } from '../storage/storageService';
import { AppState } from '../types';
import { formatMl, calcProgress } from '../utils/hydration';
import { todayKey } from '../utils/date';

const QUICK_ADD_AMOUNTS = [100, 250, 500] as const;

export default function HomeScreen() {
  const [appState, setAppState] = useState<AppState | null>(null);
  // Track whether a save is needed after a state update
  const needsSave = React.useRef(false);

  // Load & rollover state on mount
  useEffect(() => {
    let cancelled = false; // guard against setting state on unmounted component
    (async () => {
      const loaded = await loadAppState();
      const rolled = await checkAndRollover(loaded);
      if (!cancelled) setAppState(rolled);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist any state change that was flagged as needing a save
  useEffect(() => {
    if (appState && needsSave.current) {
      needsSave.current = false;
      saveAppState(appState);
    }
  }, [appState]);

  // Use functional setState so rapid taps always accumulate correctly,
  // even if multiple taps fire before the first re-render.
  const handleAddWater = useCallback((amount: number) => {
    needsSave.current = true;
    setAppState((prev) => (prev ? { ...prev, todayIntakeMl: prev.todayIntakeMl + amount } : prev));
  }, []);

  const handleReset = useCallback(() => {
    Alert.alert('Reset Today', 'Clear all water intake for today?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: () => {
          // Use functional setState so we never overwrite a concurrently
          // updated field (e.g. dailyGoalMl changed from Settings).
          needsSave.current = true;
          setAppState((prev) => (prev ? { ...prev, todayIntakeMl: 0, dateKey: todayKey() } : prev));
        },
      },
    ]);
  }, []);

  if (!appState) {
    return (
      <View style={styles.center}>
        <Text>Loading…</Text>
      </View>
    );
  }

  const progress = calcProgress(appState.todayIntakeMl, appState.dailyGoalMl);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>Today's Hydration</Text>

      {/* Intake vs Goal */}
      <Text style={styles.intake}>
        {formatMl(appState.todayIntakeMl)} <Text style={styles.goal}>/ {formatMl(appState.dailyGoalMl)}</Text>
      </Text>

      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <HydrationProgressBar progress={progress} />
        <Text style={styles.progressLabel}>{progress}%</Text>
      </View>

      {/* Quick Add Buttons */}
      <Text style={styles.sectionLabel}>Quick Add</Text>
      <View style={styles.quickAddRow}>
        {QUICK_ADD_AMOUNTS.map((amount) => (
          <QuickAddButton key={amount} amount={amount} label={`+${amount} ml`} onPress={handleAddWater} />
        ))}
      </View>

      {/* Reset */}
      <TouchableOpacity style={styles.resetButton} onPress={handleReset} accessibilityRole='button'>
        <Text style={styles.resetLabel}>Reset Today</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
  },
  intake: {
    fontSize: 42,
    fontWeight: '800',
    color: '#4A90D9',
    marginBottom: 16,
  },
  goal: {
    fontSize: 24,
    fontWeight: '400',
    color: '#888',
  },
  progressWrapper: {
    width: '100%',
    marginBottom: 32,
  },
  progressLabel: {
    textAlign: 'right',
    marginTop: 4,
    fontSize: 13,
    color: '#4A90D9',
    fontWeight: '600',
  },
  sectionLabel: {
    alignSelf: 'flex-start',
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  quickAddRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 32,
  },
  resetButton: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E05C5C',
  },
  resetLabel: {
    color: '#E05C5C',
    fontWeight: '600',
    fontSize: 15,
  },
});
