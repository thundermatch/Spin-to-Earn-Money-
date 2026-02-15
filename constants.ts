
import type { Prize } from './types';

// The order of prizes in this array determines their position on the wheel.
export const PRIZES: Prize[] = [
  { id: 1, label: '10', value: 10, weight: 2, color: '#ff6b6b' },   // Rare
  { id: 2, label: 'No Reward', value: 0, weight: 40, color: '#95a5a6' }, // Common
  { id: 3, label: '5', value: 5, weight: 8, color: '#f9ca24' },   // Uncommon
  { id: 4, label: '2', value: 2, weight: 20, color: '#48dbfb' },  // Common
  { id: 5, label: '1', value: 1, weight: 30, color: '#1dd1a1' },  // Very Common
  { id: 6, label: '1', value: 1, weight: 30, color: '#1dd1a1' },  // Very Common
];
