import { HydrationStatus } from '../types';

/**
 * Calculates hydration progress as a percentage clamped to [0, 100].
 * @param consumedMl - millilitres consumed so far
 * @param goalMl - daily goal in millilitres
 */
export function calcProgress(consumedMl: number, goalMl: number): number {
  if (goalMl <= 0) return 0;
  const raw = (consumedMl / goalMl) * 100;
  return Math.min(100, Math.max(0, Math.round(raw)));
}

/**
 * Categorise a user's hydration status relative to their progress percentage.
 * - behind : < 50 %
 * - onTrack : 50 – 99 %
 * - ahead  : 100 %+
 */
export function getHydrationStatus(progressPct: number): HydrationStatus {
  if (progressPct >= 100) return 'ahead';
  if (progressPct >= 50) return 'onTrack';
  return 'behind';
}

/** Format millilitres as a human-readable string, e.g. 1500 → "1.5 L". */
export function formatMl(ml: number): string {
  if (ml >= 1000) return `${(ml / 1000).toFixed(1)} L`;
  return `${ml} ml`;
}
