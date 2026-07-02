import React, { memo, useCallback } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface QuickAddButtonProps {
  /** Amount in ml to add, e.g. 250 */
  amount: number;
  /** Display label, e.g. "+250 ml" */
  label: string;
  onPress: (amount: number) => void;
}

// memo: avoids re-rendering all 3 buttons on every intake update.
// The parent already stabilises `onPress` with useCallback, so props
// will be referentially equal between renders.
export const QuickAddButton = memo(function QuickAddButton({ amount, label, onPress }: QuickAddButtonProps) {
  // Stable handler: only re-created when amount/onPress change.
  const handlePress = useCallback(() => onPress(amount), [amount, onPress]);
  return (
    <TouchableOpacity style={styles.button} onPress={handlePress} accessibilityLabel={`Add ${amount} millilitres`} accessibilityRole='button'>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4A90D9',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    margin: 6,
    minWidth: 80,
    alignItems: 'center',
  },
  label: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
