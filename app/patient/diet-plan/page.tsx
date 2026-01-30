'use client';

import { useAuth } from '@/lib/context/auth-context';
import { useData } from '@/lib/context/data-context';
import { Card, CardTitle } from '@/components/ui/card';
import { ProgressRing } from '@/components/ui/progress-ring';
import { Badge } from '@/components/ui/badge';
import { getDailyTotals, getTodayStr, formatDate } from '@/lib/utils';
import { Target, Utensils } from 'lucide-react';

const mealColors = { breakfast: '#FF9500', lunch: '#34C759', dinner: '#007AFF', snack: '#AF52DE' };
const mealIcons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' };

export default function DietPlanPage() {
  const { user } = useAuth();
  const { patients, getPatientDietPlan, getPatientFoodEntries } = useData();
  const patient = patients.find(p => p.userId === user?.id);

  if (!patient) return null;

  const plan = getPatientDietPlan(patient.id);
  const todayEntries = getPatientFoodEntries(patient.id, getTodayStr());
  const totals = getDailyTotals(todayEntries);

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Utensils className="w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900">No Active Diet Plan</h3>
        <p className="text-sm text-gray-500 mt-1">Your nutritionist hasn&apos;t created a plan yet.</p>
      </div>
    );
  }

  const targets = plan.dailyTargets;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Your Diet Plan</h2>
        <p className="text-gray-500 text-sm mt-0.5">
          {formatDate(plan.startDate)} — {plan.endDate ? formatDate(plan.endDate) : 'Ongoing'}
        </p>
      </div>

      {/* Status */}
      <Card className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Target className="w-5 h-5 text-health-green" />
          <span className="font-medium text-gray-900">Plan Status</span>
        </div>
        <Badge variant="green">Active</Badge>
      </Card>

      {/* Daily Targets with Progress */}
      <Card accent="green">
        <CardTitle>Daily Targets — Today&apos;s Progress</CardTitle>
        <div className="grid grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Calories', current: totals.calories, target: targets.calories, unit: 'kcal', color: '#34C759' },
            { label: 'Protein', current: totals.protein, target: targets.protein, unit: 'g', color: '#FF3B30' },
            { label: 'Carbs', current: totals.carbs, target: targets.carbs, unit: 'g', color: '#FF9500' },
            { label: 'Fat', current: totals.fat, target: targets.fat, unit: 'g', color: '#007AFF' },
          ].map(t => (
            <div key={t.label} className="flex flex-col items-center">
              <div className="relative">
                <ProgressRing value={t.current} max={t.target} size={60} strokeWidth={5} color={t.color} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold">{Math.min(Math.round((t.current / t.target) * 100), 100)}%</span>
                </div>
              </div>
              <p className="text-[10px] font-medium text-gray-500 mt-1">{t.label}</p>
              <p className="text-[10px] text-gray-400">{t.current}/{t.target}{t.unit}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Meal Suggestions */}
      {plan.meals.map(meal => (
        <Card key={meal.meal}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">{mealIcons[meal.meal]}</span>
            <CardTitle className="mb-0 capitalize">{meal.meal}</CardTitle>
            <span className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${mealColors[meal.meal]}15`, color: mealColors[meal.meal] }}>
              {meal.targetCalories} kcal
            </span>
          </div>
          <ul className="space-y-2">
            {meal.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-health-green mt-0.5">•</span>
                {s}
              </li>
            ))}
          </ul>
        </Card>
      ))}

      {/* Notes */}
      {plan.notes && (
        <Card accent="blue">
          <CardTitle>Nutritionist Notes</CardTitle>
          <p className="text-sm text-gray-700 mt-2">{plan.notes}</p>
        </Card>
      )}
    </div>
  );
}
