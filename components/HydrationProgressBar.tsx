import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

interface HydrationProgressBarProps {
  /** Progress value between 0 and 100 */
  progress: number;
}

// memo: only re-paints when the progress number actually changes.
export const HydrationProgressBar = memo(function HydrationProgressBar({ progress }: HydrationProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <View style={styles.track} accessibilityRole='progressbar' accessibilityValue={{ min: 0, max: 100, now: clamped }}>
      <View style={[styles.fill, { width: `${clamped}%` }]} />
    </View>
  );
});

const styles = StyleSheet.create({
  track: {
    height: 14,
    width: '100%',
    backgroundColor: '#D9EEF8',
    borderRadius: 7,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#4A90D9',
    borderRadius: 7,
  },
});
