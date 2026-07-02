import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { loadAppState, loadRecentHistory } from '../storage/storageService';
import { DailyRecordView } from '../types';
import { calcProgress, formatMl } from '../utils/hydration';
import { formatDateLabel, todayKey } from '../utils/date';

export default function HistoryScreen() {
  const [records, setRecords] = useState<DailyRecordView[]>([]);
  const [loading, setLoading] = useState(true);

  // Reload every time this tab is focused so changes made on the Home screen
  // (adding water, resetting) are immediately reflected in the Today row.
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        const [state, history] = await Promise.all([loadAppState(), loadRecentHistory(7)]);
        if (cancelled) return;

        // Prepend today's live record so the current day is always visible
        const todayRecord: DailyRecordView = {
          date: todayKey(),
          totalMl: state.todayIntakeMl,
          goalMl: state.dailyGoalMl,
        };

        const past: DailyRecordView[] = history.map((r) => ({
          ...r,
          goalMl: state.dailyGoalMl,
        }));

        setRecords([todayRecord, ...past]);
        setLoading(false);
      })();
      return () => {
        cancelled = true;
      };
    }, []),
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading…</Text>
      </View>
    );
  }

  if (records.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>No history yet</Text>
        <Text style={styles.emptySubtitle}>Start tracking today and your history will appear here.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={records}
      keyExtractor={(item) => item.date}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.heading}>Last 7 Days</Text>}
      renderItem={({ item, index }) => {
        const isToday = index === 0;
        const progress = calcProgress(item.totalMl, item.goalMl);
        return (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.dateLabel}>
                {formatDateLabel(item.date)}
                {isToday ? <Text style={styles.todayBadge}> · Today</Text> : null}
              </Text>
              <Text style={styles.intakeLabel}>{formatMl(item.totalMl)}</Text>
            </View>

            {/* Inline progress bar */}
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {progress}% of {formatMl(item.goalMl)}
            </Text>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  list: {
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dateLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  todayBadge: {
    color: '#4A90D9',
    fontWeight: '700',
  },
  intakeLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4A90D9',
  },
  track: {
    height: 8,
    backgroundColor: '#D9EEF8',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  fill: {
    height: '100%',
    backgroundColor: '#4A90D9',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#888',
  },
});
