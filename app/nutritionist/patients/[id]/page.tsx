'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useData } from '@/lib/context/data-context';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MetricCard } from '@/components/ui/metric-card';
import { ProgressRing } from '@/components/ui/progress-ring';
import { MacroDonut } from '@/components/charts/macro-donut';
import { TrendLine } from '@/components/charts/trend-line';
import { CalorieBar } from '@/components/charts/calorie-bar';
import { NutritionistNote } from '@/lib/types';
import { getInitials, getDailyTotals, formatDate, getTodayStr, getMoodEmoji } from '@/lib/utils';
import { ArrowLeft, Scale, Flame, Droplets, Target, Activity, FlaskConical, ScanLine, ClipboardList, FileText } from 'lucide-react';

type Tab = 'overview' | 'food-log' | 'blood-tests' | 'body-scans' | 'diet-plan' | 'notes';

const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: 'overview', label: 'Overview', icon: <Activity className="w-4 h-4" /> },
  { key: 'food-log', label: 'Food Log', icon: <Target className="w-4 h-4" /> },
  { key: 'blood-tests', label: 'Blood Tests', icon: <FlaskConical className="w-4 h-4" /> },
  { key: 'body-scans', label: 'Body Scans', icon: <ScanLine className="w-4 h-4" /> },
  { key: 'diet-plan', label: 'Diet Plan', icon: <ClipboardList className="w-4 h-4" /> },
  { key: 'notes', label: 'Notes', icon: <FileText className="w-4 h-4" /> },
];

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const patientId = params.id as string;
  const data = useData();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const patient = data.getPatient(patientId);
  if (!patient) return <p className="text-center py-20 text-gray-500">Patient not found</p>;

  const today = getTodayStr();
  const todayEntries = data.getPatientFoodEntries(patient.id, today);
  const todayTotals = getDailyTotals(todayEntries);
  const plan = data.getPatientDietPlan(patient.id);
  const bloodTests = data.getPatientBloodTests(patient.id);
  const bodyScans = data.getPatientBodyScans(patient.id);
  const checkIns = data.getPatientCheckIns(patient.id);
  const notes = data.getPatientNotes(patient.id);

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <button onClick={() => router.push('/nutritionist')} className="flex items-center gap-1 text-health-blue text-sm hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to patients
      </button>

      <Card className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-health-blue to-health-purple flex items-center justify-center text-white font-bold text-lg shrink-0">
          {getInitials(patient.name)}
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900">{patient.name}</h2>
          <p className="text-sm text-gray-500">{patient.age}y • {patient.gender} • {patient.height}cm</p>
          <div className="flex items-center gap-3 mt-1">
            <Badge variant="blue">{patient.currentWeight}kg → {patient.goalWeight}kg</Badge>
            <Badge variant="orange">🔥 {patient.streak} day streak</Badge>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition ${
              activeTab === tab.key
                ? 'bg-health-blue text-white shadow-sm'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && <OverviewTab patient={patient} todayTotals={todayTotals} plan={plan} checkIns={checkIns} bloodTests={bloodTests} bodyScans={bodyScans} />}
      {activeTab === 'food-log' && <FoodLogTab patientId={patient.id} data={data} />}
      {activeTab === 'blood-tests' && <BloodTestTab bloodTests={bloodTests} />}
      {activeTab === 'body-scans' && <BodyScanTab bodyScans={bodyScans} />}
      {activeTab === 'diet-plan' && <DietPlanTab plan={plan} />}
      {activeTab === 'notes' && <NotesTab notes={notes} patientId={patient.id} data={data} />}
    </div>
  );
}

function OverviewTab({ patient, todayTotals, plan, checkIns, bloodTests, bodyScans }: any) {
  const calorieTarget = plan?.dailyTargets.calories || 2000;

  const weightData = checkIns
    .filter((c: any) => c.weight)
    .slice(0, 10)
    .reverse()
    .map((c: any) => ({ label: formatDate(c.date).split(',')[0], value: c.weight }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MetricCard icon={<Scale className="w-5 h-5" />} label="Weight" value={patient.currentWeight} unit="kg" color="#FF3B30" accent="red" />
        <MetricCard icon={<Flame className="w-5 h-5" />} label="Streak" value={patient.streak} unit="days" color="#FF9500" accent="orange" />
        <MetricCard icon={<Target className="w-5 h-5" />} label="Today Cal" value={todayTotals.calories} unit={`/${calorieTarget}`} color="#34C759" accent="green" />
        <MetricCard icon={<Droplets className="w-5 h-5" />} label="Goal Gap" value={Math.abs(patient.currentWeight - patient.goalWeight).toFixed(1)} unit="kg" color="#007AFF" accent="blue" />
      </div>

      {/* Macro breakdown */}
      <Card accent="green">
        <CardTitle>Today&apos;s Macros</CardTitle>
        <div className="mt-3">
          <MacroDonut protein={todayTotals.protein} carbs={todayTotals.carbs} fat={todayTotals.fat} />
        </div>
      </Card>

      {/* Weight Trend */}
      {weightData.length > 1 && (
        <Card accent="red">
          <CardTitle>Weight Trend</CardTitle>
          <div className="mt-3">
            <TrendLine data={weightData} color="#FF3B30" height={150} showAxis unit=" kg" />
          </div>
        </Card>
      )}

      {/* Latest Blood Test Highlights */}
      {bloodTests.length > 0 && (
        <Card accent="purple">
          <CardTitle>Latest Blood Test — {formatDate(bloodTests[0].date)}</CardTitle>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Object.entries(bloodTests[0].metrics).map(([key, val]) => (
              <div key={key} className="bg-gray-50 rounded-xl p-2.5">
                <p className="text-[10px] text-gray-500 uppercase">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                <p className="text-sm font-semibold text-gray-900">{val as number}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Latest Body Scan */}
      {bodyScans.length > 0 && (
        <Card accent="purple">
          <CardTitle>Latest Body Scan — {formatDate(bodyScans[0].date)}</CardTitle>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="relative inline-block">
                <ProgressRing value={100 - bodyScans[0].bodyFatPercentage} max={100} size={70} strokeWidth={6} color="#AF52DE" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold">{bodyScans[0].bodyFatPercentage}%</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Body Fat</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{bodyScans[0].leanMass}</p>
              <p className="text-xs text-gray-500">Lean Mass (kg)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{bodyScans[0].fatMass}</p>
              <p className="text-xs text-gray-500">Fat Mass (kg)</p>
            </div>
          </div>
        </Card>
      )}

      {/* Recent Check-ins */}
      <Card>
        <CardTitle>Recent Check-ins</CardTitle>
        <div className="mt-3 space-y-2">
          {checkIns.slice(0, 5).map((ci: any) => (
            <div key={ci.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getMoodEmoji(ci.mood)}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{formatDate(ci.date)}</p>
                  {ci.notes && <p className="text-xs text-gray-400 truncate max-w-[200px]">{ci.notes}</p>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {ci.weight && <span className="text-xs text-gray-500">{ci.weight}kg</span>}
                {ci.followedPlan ? <Badge variant="green">On plan</Badge> : <Badge variant="orange">Off plan</Badge>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FoodLogTab({ patientId, data }: any) {
  const [date, setDate] = useState(getTodayStr());
  const entries = data.getPatientFoodEntries(patientId, date);
  const totals = getDailyTotals(entries);

  // Build weekly calorie data
  const weekData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    const dayEntries = data.getPatientFoodEntries(patientId, ds);
    const dayTotals = getDailyTotals(dayEntries);
    weekData.push({ label: d.toLocaleDateString('en-US', { weekday: 'short' }), calories: dayTotals.calories });
  }

  const plan = data.getPatientDietPlan(patientId);

  return (
    <div className="space-y-4">
      <Card>
        <CardTitle>Weekly Calories</CardTitle>
        <div className="mt-3">
          <CalorieBar data={weekData} target={plan?.dailyTargets.calories} height={180} />
        </div>
      </Card>

      <Card accent="green">
        <div className="flex items-center justify-between mb-3">
          <CardTitle className="mb-0">Daily Breakdown</CardTitle>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-2 py-1"
          />
        </div>
        <div className="grid grid-cols-4 gap-2 mb-3">
          <div className="text-center bg-health-green/5 rounded-lg p-2">
            <p className="text-xs text-gray-500">Cal</p>
            <p className="text-sm font-bold">{totals.calories}</p>
          </div>
          <div className="text-center bg-health-red/5 rounded-lg p-2">
            <p className="text-xs text-gray-500">Protein</p>
            <p className="text-sm font-bold">{totals.protein}g</p>
          </div>
          <div className="text-center bg-health-orange/5 rounded-lg p-2">
            <p className="text-xs text-gray-500">Carbs</p>
            <p className="text-sm font-bold">{totals.carbs}g</p>
          </div>
          <div className="text-center bg-health-blue/5 rounded-lg p-2">
            <p className="text-xs text-gray-500">Fat</p>
            <p className="text-sm font-bold">{totals.fat}g</p>
          </div>
        </div>
        {entries.length > 0 ? entries.map((entry: any) => (
          <div key={entry.id} className="mb-3 last:mb-0">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1 capitalize">{entry.meal}</p>
            {entry.items.map((item: any, i: number) => (
              <div key={i} className="flex justify-between py-1 text-sm border-b border-gray-50 last:border-0">
                <span className="text-gray-700">{item.name} <span className="text-gray-400">({item.quantity})</span></span>
                <span className="text-gray-900 font-medium">{item.calories} kcal</span>
              </div>
            ))}
          </div>
        )) : (
          <p className="text-sm text-gray-400 text-center py-4">No entries for this date</p>
        )}
      </Card>
    </div>
  );
}

function BloodTestTab({ bloodTests }: any) {
  if (bloodTests.length === 0) return <p className="text-center py-10 text-gray-400">No blood tests recorded</p>;

  const metricKeys = ['totalCholesterol', 'hdl', 'ldl', 'triglycerides', 'fastingGlucose', 'hba1c', 'vitaminD', 'iron', 'b12', 'tsh'];
  const metricLabels: Record<string, string> = {
    totalCholesterol: 'Total Cholesterol', hdl: 'HDL', ldl: 'LDL', triglycerides: 'Triglycerides',
    fastingGlucose: 'Fasting Glucose', hba1c: 'HbA1c', vitaminD: 'Vitamin D', iron: 'Iron', b12: 'B12', tsh: 'TSH',
  };
  const metricUnits: Record<string, string> = {
    totalCholesterol: 'mg/dL', hdl: 'mg/dL', ldl: 'mg/dL', triglycerides: 'mg/dL',
    fastingGlucose: 'mg/dL', hba1c: '%', vitaminD: 'ng/mL', iron: 'ug/dL', b12: 'pg/mL', tsh: 'mIU/L',
  };

  return (
    <div className="space-y-4">
      {/* Trend charts for key metrics */}
      {['totalCholesterol', 'fastingGlucose', 'vitaminD'].map(key => {
        const trendData = bloodTests
          .filter((bt: any) => bt.metrics[key] !== undefined)
          .reverse()
          .map((bt: any) => ({ label: formatDate(bt.date).split(',')[0], value: bt.metrics[key] }));
        if (trendData.length < 2) return null;
        return (
          <Card key={key} accent="red">
            <CardTitle>{metricLabels[key]} Trend</CardTitle>
            <div className="mt-2">
              <TrendLine data={trendData} color="#FF3B30" height={120} showAxis unit={` ${metricUnits[key]}`} />
            </div>
          </Card>
        );
      })}

      {/* Full results table */}
      {bloodTests.map((bt: any) => (
        <Card key={bt.id}>
          <div className="flex items-center justify-between mb-3">
            <CardTitle className="mb-0">{formatDate(bt.date)}</CardTitle>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {metricKeys.map(key => {
              const val = bt.metrics[key];
              if (val === undefined) return null;
              return (
                <div key={key} className="bg-gray-50 rounded-xl p-2.5">
                  <p className="text-[10px] text-gray-500 uppercase">{metricLabels[key]}</p>
                  <p className="text-sm font-semibold text-gray-900">{val} <span className="text-gray-400 font-normal text-xs">{metricUnits[key]}</span></p>
                </div>
              );
            })}
          </div>
          {bt.notes && <p className="text-sm text-gray-600 mt-3 bg-health-blue/5 rounded-lg p-2">{bt.notes}</p>}
        </Card>
      ))}
    </div>
  );
}

function BodyScanTab({ bodyScans }: any) {
  if (bodyScans.length === 0) return <p className="text-center py-10 text-gray-400">No body scans recorded</p>;

  const bfTrend = bodyScans
    .slice()
    .reverse()
    .map((s: any) => ({ label: formatDate(s.date).split(',')[0], value: s.bodyFatPercentage }));

  return (
    <div className="space-y-4">
      {bfTrend.length > 1 && (
        <Card accent="purple">
          <CardTitle>Body Fat % Trend</CardTitle>
          <div className="mt-3">
            <TrendLine data={bfTrend} color="#AF52DE" height={150} showAxis unit="%" />
          </div>
        </Card>
      )}

      {bodyScans.map((scan: any) => (
        <Card key={scan.id}>
          <CardTitle>{formatDate(scan.date)}</CardTitle>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: 'Body Fat', value: `${scan.bodyFatPercentage}%`, color: '#AF52DE' },
              { label: 'Lean Mass', value: `${scan.leanMass} kg`, color: '#34C759' },
              { label: 'Fat Mass', value: `${scan.fatMass} kg`, color: '#FF9500' },
              scan.visceralFat !== undefined && { label: 'Visceral Fat', value: scan.visceralFat, color: '#FF3B30' },
              scan.muscleMass !== undefined && { label: 'Muscle Mass', value: `${scan.muscleMass} kg`, color: '#007AFF' },
            ].filter(Boolean).map((item: any) => (
              <div key={item.label} className="rounded-xl p-3" style={{ backgroundColor: `${item.color}08` }}>
                <p className="text-xs text-gray-500">{item.label}</p>
                <p className="text-lg font-bold" style={{ color: item.color }}>{item.value}</p>
              </div>
            ))}
          </div>
          {scan.notes && <p className="text-sm text-gray-600 mt-3">{scan.notes}</p>}
        </Card>
      ))}
    </div>
  );
}

function DietPlanTab({ plan }: any) {
  if (!plan) return <p className="text-center py-10 text-gray-400">No active diet plan</p>;

  return (
    <div className="space-y-4">
      <Card accent="green">
        <div className="flex items-center justify-between mb-3">
          <CardTitle className="mb-0">Active Plan</CardTitle>
          <Badge variant="green">Active</Badge>
        </div>
        <p className="text-sm text-gray-500">{formatDate(plan.startDate)} — {plan.endDate ? formatDate(plan.endDate) : 'Ongoing'}</p>
        <div className="grid grid-cols-4 gap-2 mt-3">
          <div className="bg-health-green/5 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">Calories</p>
            <p className="text-sm font-bold">{plan.dailyTargets.calories}</p>
          </div>
          <div className="bg-health-red/5 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">Protein</p>
            <p className="text-sm font-bold">{plan.dailyTargets.protein}g</p>
          </div>
          <div className="bg-health-orange/5 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">Carbs</p>
            <p className="text-sm font-bold">{plan.dailyTargets.carbs}g</p>
          </div>
          <div className="bg-health-blue/5 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">Fat</p>
            <p className="text-sm font-bold">{plan.dailyTargets.fat}g</p>
          </div>
        </div>
      </Card>

      {plan.meals.map((meal: any) => (
        <Card key={meal.meal}>
          <div className="flex items-center justify-between mb-2">
            <CardTitle className="mb-0 capitalize">{meal.meal}</CardTitle>
            <span className="text-xs text-gray-500">{meal.targetCalories} kcal</span>
          </div>
          <ul className="space-y-1">
            {meal.suggestions.map((s: string, i: number) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-health-green mt-0.5">•</span> {s}
              </li>
            ))}
          </ul>
        </Card>
      ))}

      {plan.notes && (
        <Card accent="blue">
          <CardTitle>Notes</CardTitle>
          <p className="text-sm text-gray-700 mt-1">{plan.notes}</p>
        </Card>
      )}
    </div>
  );
}

function NotesTab({ notes, patientId, data }: any) {
  const [newNote, setNewNote] = useState('');
  const [newTags, setNewTags] = useState('');

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: NutritionistNote = {
      id: `nn-${Date.now()}`,
      patientId,
      nutritionistId: 'n1',
      date: getTodayStr(),
      content: newNote.trim(),
      tags: newTags ? newTags.split(',').map((t: string) => t.trim()) : undefined,
    };
    data.addNote(note);
    setNewNote('');
    setNewTags('');
  };

  return (
    <div className="space-y-4">
      {/* Add Note Form */}
      <Card accent="blue">
        <CardTitle>Add Note</CardTitle>
        <textarea
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          className="w-full mt-2 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue resize-none"
          rows={3}
          placeholder="Add a note about this patient..."
        />
        <input
          type="text"
          value={newTags}
          onChange={e => setNewTags(e.target.value)}
          className="w-full mt-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
          placeholder="Tags (comma-separated, e.g., progress, blood-work)"
        />
        <button
          onClick={handleAddNote}
          disabled={!newNote.trim()}
          className="mt-3 px-5 py-2 bg-health-blue text-white font-medium rounded-xl text-sm disabled:opacity-50 hover:opacity-90 transition"
        >
          Add Note
        </button>
      </Card>

      {/* Notes List */}
      {notes.map((note: any) => (
        <Card key={note.id}>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-gray-500">{formatDate(note.date)}</p>
            {note.tags && (
              <div className="flex gap-1">
                {note.tags.map((tag: string) => (
                  <Badge key={tag} variant="blue">{tag}</Badge>
                ))}
              </div>
            )}
          </div>
          <p className="text-sm text-gray-800 leading-relaxed">{note.content}</p>
        </Card>
      ))}

      {notes.length === 0 && (
        <p className="text-center py-10 text-gray-400">No notes yet. Add one above.</p>
      )}
    </div>
  );
}
