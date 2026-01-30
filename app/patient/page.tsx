'use client';

import { useAuth } from '@/lib/context/auth-context';
import { useData } from '@/lib/context/data-context';
import { Card, CardTitle } from '@/components/ui/card';
import { MetricCard } from '@/components/ui/metric-card';
import { ProgressRing } from '@/components/ui/progress-ring';
import { MacroDonut } from '@/components/charts/macro-donut';
import { getDailyTotals, getTodayStr } from '@/lib/utils';
import { Flame, Droplets, Scale, Zap } from 'lucide-react';
import Link from 'next/link';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { patients, getPatientFoodEntries, getPatientDietPlan, getPatientCheckIns } = useData();

  const patient = patients.find(p => p.userId === user?.id);
  if (!patient) return null;

  const today = getTodayStr();
  const todayEntries = getPatientFoodEntries(patient.id, today);
  const totals = getDailyTotals(todayEntries);
  const plan = getPatientDietPlan(patient.id);
  const checkIns = getPatientCheckIns(patient.id);
  const todayCheckIn = checkIns.find(c => c.date === today);

  const calorieTarget = plan?.dailyTargets.calories || 2000;
  const waterIntake = todayCheckIn?.waterIntake || 0;

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Hi, {user?.name.split(' ')[0]}</h2>
        <p className="text-gray-500 text-sm mt-0.5">Here&apos;s your health summary for today</p>
      </div>

      {/* Streak + Calories Ring */}
      <Card className="flex items-center justify-between">
        <div>
          <CardTitle>Today&apos;s Calories</CardTitle>
          <p className="text-3xl font-bold text-gray-900 mt-1">{totals.calories}</p>
          <p className="text-sm text-gray-500">of {calorieTarget} kcal</p>
        </div>
        <div className="relative">
          <ProgressRing
            value={totals.calories}
            max={calorieTarget}
            size={100}
            strokeWidth={8}
            color="#34C759"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-gray-900">{Math.round((totals.calories / calorieTarget) * 100)}%</span>
          </div>
        </div>
      </Card>

      {/* Macro Breakdown */}
      <Card accent="green">
        <CardTitle>Macros</CardTitle>
        <div className="mt-3">
          <MacroDonut protein={totals.protein} carbs={totals.carbs} fat={totals.fat} size={100} />
        </div>
        {plan && (
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="bg-health-red/5 rounded-xl p-2">
              <p className="text-xs text-gray-500">Protein</p>
              <p className="text-sm font-semibold">{totals.protein}g <span className="text-gray-400">/ {plan.dailyTargets.protein}g</span></p>
            </div>
            <div className="bg-health-orange/5 rounded-xl p-2">
              <p className="text-xs text-gray-500">Carbs</p>
              <p className="text-sm font-semibold">{totals.carbs}g <span className="text-gray-400">/ {plan.dailyTargets.carbs}g</span></p>
            </div>
            <div className="bg-health-blue/5 rounded-xl p-2">
              <p className="text-xs text-gray-500">Fat</p>
              <p className="text-sm font-semibold">{totals.fat}g <span className="text-gray-400">/ {plan.dailyTargets.fat}g</span></p>
            </div>
          </div>
        )}
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard
          icon={<Droplets className="w-5 h-5" />}
          label="Water"
          value={waterIntake > 0 ? (waterIntake / 1000).toFixed(1) : '—'}
          unit="L"
          color="#007AFF"
          accent="blue"
        />
        <MetricCard
          icon={<Zap className="w-5 h-5" />}
          label="Streak"
          value={patient.streak}
          unit="days"
          color="#FF9500"
          accent="orange"
        />
        <MetricCard
          icon={<Scale className="w-5 h-5" />}
          label="Weight"
          value={todayCheckIn?.weight || patient.currentWeight}
          unit="kg"
          change={`Goal: ${patient.goalWeight} kg`}
          changeType="neutral"
          color="#FF3B30"
          accent="red"
        />
        <MetricCard
          icon={<Flame className="w-5 h-5" />}
          label="Meals Logged"
          value={todayEntries.length}
          unit={`/ 4`}
          color="#34C759"
          accent="green"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/patient/food-log" className="bg-health-green text-white rounded-2xl p-4 text-center font-semibold shadow-sm hover:opacity-90 transition">
          Log Food
        </Link>
        <Link href="/patient/check-in" className="bg-health-blue text-white rounded-2xl p-4 text-center font-semibold shadow-sm hover:opacity-90 transition">
          Check In
        </Link>
      </div>
    </div>
  );
}
