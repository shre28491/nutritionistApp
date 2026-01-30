'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/context/auth-context';
import { useData } from '@/lib/context/data-context';
import { Card, CardTitle } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { getDailyTotals, getTodayStr } from '@/lib/utils';
import { FoodEntry, FoodItem } from '@/lib/types';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const mealLabels = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snacks' } as const;
const mealColors = { breakfast: '#FF9500', lunch: '#34C759', dinner: '#007AFF', snack: '#AF52DE' };

export default function FoodLogPage() {
  const { user } = useAuth();
  const { patients, getPatientFoodEntries, addFoodEntry } = useData();
  const patient = patients.find(p => p.userId === user?.id);

  const [selectedDate, setSelectedDate] = useState(getTodayStr());
  const [showModal, setShowModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [formData, setFormData] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '', quantity: '' });

  if (!patient) return null;

  const entries = getPatientFoodEntries(patient.id, selectedDate);
  const totals = getDailyTotals(entries);

  const changeDate = (dir: number) => {
    const d = new Date(selectedDate + 'T00:00:00');
    d.setDate(d.getDate() + dir);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const formatDisplayDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    const today = getTodayStr();
    if (dateStr === today) return 'Today';
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (dateStr === yesterday.toISOString().split('T')[0]) return 'Yesterday';
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const openAddModal = (meal: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    setSelectedMeal(meal);
    setFormData({ name: '', calories: '', protein: '', carbs: '', fat: '', quantity: '' });
    setShowModal(true);
  };

  const handleAdd = () => {
    if (!formData.name || !formData.calories) return;
    const item: FoodItem = {
      name: formData.name,
      calories: Number(formData.calories),
      protein: Number(formData.protein) || 0,
      carbs: Number(formData.carbs) || 0,
      fat: Number(formData.fat) || 0,
      quantity: formData.quantity || '1 serving',
    };
    const existing = entries.find(e => e.meal === selectedMeal);
    if (existing) {
      existing.items.push(item);
      addFoodEntry({ ...existing }); // trigger re-render via new ref
    } else {
      const newEntry: FoodEntry = {
        id: `fe-${Date.now()}`,
        patientId: patient.id,
        date: selectedDate,
        meal: selectedMeal,
        items: [item],
      };
      addFoodEntry(newEntry);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Date Selector */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-3 shadow-sm border border-gray-100">
        <button onClick={() => changeDate(-1)} className="p-2 hover:bg-gray-50 rounded-xl">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <span className="font-semibold text-gray-900">{formatDisplayDate(selectedDate)}</span>
        <button onClick={() => changeDate(1)} className="p-2 hover:bg-gray-50 rounded-xl" disabled={selectedDate === getTodayStr()}>
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'Calories', value: totals.calories, unit: 'kcal', color: '#34C759' },
          { label: 'Protein', value: totals.protein, unit: 'g', color: '#FF3B30' },
          { label: 'Carbs', value: totals.carbs, unit: 'g', color: '#FF9500' },
          { label: 'Fat', value: totals.fat, unit: 'g', color: '#007AFF' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100">
            <p className="text-[10px] font-medium text-gray-500 uppercase">{s.label}</p>
            <p className="text-lg font-bold mt-0.5" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[10px] text-gray-400">{s.unit}</p>
          </div>
        ))}
      </div>

      {/* Meals */}
      {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map(meal => {
        const mealEntries = entries.filter(e => e.meal === meal);
        const mealItems = mealEntries.flatMap(e => e.items);
        const mealCals = mealItems.reduce((sum, i) => sum + i.calories, 0);

        return (
          <Card key={meal}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: mealColors[meal] }} />
                <CardTitle className="mb-0">{mealLabels[meal]}</CardTitle>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-500">{mealCals} kcal</span>
                <button
                  onClick={() => openAddModal(meal)}
                  className="p-1.5 rounded-full hover:bg-gray-100 transition"
                >
                  <Plus className="w-4 h-4 text-health-blue" />
                </button>
              </div>
            </div>
            {mealItems.length > 0 ? (
              <div className="space-y-2">
                {mealItems.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{item.calories} kcal</p>
                      <p className="text-xs text-gray-400">P:{item.protein}g C:{item.carbs}g F:{item.fat}g</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center py-3">No items logged</p>
            )}
          </Card>
        );
      })}

      {/* Add Food Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={`Add to ${mealLabels[selectedMeal]}`}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Food Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
              className="w-full mt-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
              placeholder="e.g., Grilled Chicken"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Quantity</label>
            <input
              type="text"
              value={formData.quantity}
              onChange={e => setFormData(f => ({ ...f, quantity: e.target.value }))}
              className="w-full mt-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
              placeholder="e.g., 200g or 1 cup"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Calories *</label>
              <input
                type="number"
                value={formData.calories}
                onChange={e => setFormData(f => ({ ...f, calories: e.target.value }))}
                className="w-full mt-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
                placeholder="kcal"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Protein (g)</label>
              <input
                type="number"
                value={formData.protein}
                onChange={e => setFormData(f => ({ ...f, protein: e.target.value }))}
                className="w-full mt-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Carbs (g)</label>
              <input
                type="number"
                value={formData.carbs}
                onChange={e => setFormData(f => ({ ...f, carbs: e.target.value }))}
                className="w-full mt-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Fat (g)</label>
              <input
                type="number"
                value={formData.fat}
                onChange={e => setFormData(f => ({ ...f, fat: e.target.value }))}
                className="w-full mt-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue"
              />
            </div>
          </div>
          <button
            onClick={handleAdd}
            disabled={!formData.name || !formData.calories}
            className="w-full py-3 bg-health-blue text-white font-semibold rounded-xl disabled:opacity-50 hover:opacity-90 transition"
          >
            Add Food
          </button>
        </div>
      </Modal>
    </div>
  );
}
