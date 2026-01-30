'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/context/auth-context';
import { useData } from '@/lib/context/data-context';
import { Card, CardTitle } from '@/components/ui/card';
import { getTodayStr } from '@/lib/utils';
import { CheckIn } from '@/lib/types';
import { CheckCircle2, Flame } from 'lucide-react';

const moods = [
  { value: 'great', label: 'Great', emoji: '😄' },
  { value: 'good', label: 'Good', emoji: '🙂' },
  { value: 'okay', label: 'Okay', emoji: '😐' },
  { value: 'bad', label: 'Bad', emoji: '😞' },
] as const;

export default function CheckInPage() {
  const { user } = useAuth();
  const { patients, getPatientCheckIns, addCheckIn } = useData();
  const patient = patients.find(p => p.userId === user?.id);

  const [weight, setWeight] = useState('');
  const [waterIntake, setWaterIntake] = useState(2000);
  const [mood, setMood] = useState<'great' | 'good' | 'okay' | 'bad'>('good');
  const [followedPlan, setFollowedPlan] = useState(true);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!patient) return null;

  const today = getTodayStr();
  const existingCheckIn = getPatientCheckIns(patient.id).find(c => c.date === today);

  if (existingCheckIn || submitted) {
    const ci = existingCheckIn || { mood: mood, followedPlan, weight: weight ? Number(weight) : undefined, waterIntake, notes };
    return (
      <div className="space-y-5">
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-health-green/10 mb-4">
            <CheckCircle2 className="w-10 h-10 text-health-green" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Checked In!</h2>
          <p className="text-gray-500 mt-1">You&apos;re on a {patient.streak + (submitted ? 1 : 0)} day streak</p>
        </div>

        <Card>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Flame className="w-6 h-6 text-health-orange" />
            <span className="text-4xl font-bold text-health-orange">{patient.streak + (submitted ? 1 : 0)}</span>
            <span className="text-gray-500 font-medium">day streak</span>
          </div>
        </Card>

        <Card accent="green">
          <CardTitle>Today&apos;s Summary</CardTitle>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Mood</span>
              <span>{moods.find(m => m.value === ci.mood)?.emoji} {moods.find(m => m.value === ci.mood)?.label}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Followed Plan</span>
              <span>{ci.followedPlan ? '✅ Yes' : '❌ No'}</span>
            </div>
            {ci.weight && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Weight</span>
                <span>{ci.weight} kg</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Water</span>
              <span>{((ci.waterIntake || 0) / 1000).toFixed(1)}L</span>
            </div>
            {ci.notes && (
              <div className="pt-2 border-t border-gray-100">
                <p className="text-sm text-gray-600">{ci.notes}</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  const handleSubmit = () => {
    const checkIn: CheckIn = {
      id: `ci-${Date.now()}`,
      patientId: patient.id,
      date: today,
      weight: weight ? Number(weight) : undefined,
      waterIntake,
      mood,
      followedPlan,
      notes: notes || undefined,
    };
    addCheckIn(checkIn);
    setSubmitted(true);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Daily Check-In</h2>
        <p className="text-gray-500 text-sm mt-0.5">How&apos;s your day going?</p>
      </div>

      {/* Mood */}
      <Card>
        <CardTitle>How are you feeling?</CardTitle>
        <div className="flex justify-around mt-3">
          {moods.map(m => (
            <button
              key={m.value}
              onClick={() => setMood(m.value)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition ${
                mood === m.value ? 'bg-health-blue/10 scale-110' : 'hover:bg-gray-50'
              }`}
            >
              <span className="text-3xl">{m.emoji}</span>
              <span className="text-xs text-gray-600">{m.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Weight */}
      <Card>
        <CardTitle>Weight (optional)</CardTitle>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            step="0.1"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            className="flex-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
            placeholder={`Last: ${patient.currentWeight} kg`}
          />
          <span className="text-sm text-gray-500">kg</span>
        </div>
      </Card>

      {/* Water Intake */}
      <Card accent="blue">
        <CardTitle>Water Intake</CardTitle>
        <div className="mt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">{(waterIntake / 1000).toFixed(1)}L</span>
            <span className="text-sm text-gray-400">Target: 2.5L</span>
          </div>
          <input
            type="range"
            min={0}
            max={4000}
            step={100}
            value={waterIntake}
            onChange={e => setWaterIntake(Number(e.target.value))}
            className="w-full accent-health-blue"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>0L</span>
            <span>4L</span>
          </div>
        </div>
      </Card>

      {/* Followed Plan */}
      <Card accent="green">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="mb-0">Followed Diet Plan?</CardTitle>
            <p className="text-xs text-gray-400 mt-0.5">Did you stick to your meal plan today?</p>
          </div>
          <button
            onClick={() => setFollowedPlan(!followedPlan)}
            className={`w-14 h-8 rounded-full transition-colors relative ${followedPlan ? 'bg-health-green' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${followedPlan ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </Card>

      {/* Notes */}
      <Card>
        <CardTitle>Notes</CardTitle>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          className="w-full mt-2 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue resize-none"
          rows={3}
          placeholder="Any notes about your day..."
        />
      </Card>

      <button
        onClick={handleSubmit}
        className="w-full py-3.5 bg-health-green text-white font-semibold rounded-2xl shadow-sm hover:opacity-90 transition text-lg"
      >
        Complete Check-In
      </button>
    </div>
  );
}
