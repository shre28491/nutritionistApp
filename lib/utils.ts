import { FoodEntry } from './types';

export function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getDailyTotals(entries: FoodEntry[]) {
  let calories = 0, protein = 0, carbs = 0, fat = 0;
  for (const entry of entries) {
    for (const item of entry.items) {
      calories += item.calories;
      protein += item.protein;
      carbs += item.carbs;
      fat += item.fat;
    }
  }
  return { calories, protein, carbs, fat };
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getMoodEmoji(mood: string): string {
  const map: Record<string, string> = { great: '😄', good: '🙂', okay: '😐', bad: '😞' };
  return map[mood] || '🙂';
}
