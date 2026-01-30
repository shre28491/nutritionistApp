'use client';

import { useState } from 'react';
import { useData } from '@/lib/context/data-context';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MetricCard } from '@/components/ui/metric-card';
import { getInitials, getTodayStr } from '@/lib/utils';
import { Users, ClipboardList, Flame, Search } from 'lucide-react';
import Link from 'next/link';

export default function NutritionistDashboard() {
  const { patients, dietPlans, getPatientCheckIns } = useData();
  const [search, setSearch] = useState('');

  const activePlans = dietPlans.filter(p => p.status === 'active').length;
  const totalStreak = patients.reduce((sum, p) => sum + p.streak, 0);

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-0.5">Manage your patients and track their progress</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard icon={<Users className="w-5 h-5" />} label="Total Patients" value={patients.length} color="#007AFF" accent="blue" />
        <MetricCard icon={<ClipboardList className="w-5 h-5" />} label="Active Plans" value={activePlans} color="#34C759" accent="green" />
        <MetricCard icon={<Flame className="w-5 h-5" />} label="Avg Streak" value={patients.length > 0 ? Math.round(totalStreak / patients.length) : 0} unit="days" color="#FF9500" accent="orange" />
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search patients..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-health-blue/30 focus:border-health-blue shadow-sm"
        />
      </div>

      {/* Patient List */}
      <div>
        <CardTitle>Patients</CardTitle>
        <div className="mt-3 grid gap-3">
          {filtered.map(patient => {
            const checkIns = getPatientCheckIns(patient.id);
            const today = getTodayStr();
            const checkedInToday = checkIns.some(c => c.date === today);
            const lastCheckIn = checkIns[0];

            return (
              <Link key={patient.id} href={`/nutritionist/patients/${patient.id}`}>
                <Card className="hover:shadow-md transition-shadow flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-health-blue to-health-purple flex items-center justify-center text-white font-semibold text-sm shrink-0">
                    {getInitials(patient.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 truncate">{patient.name}</p>
                      {checkedInToday && <Badge variant="green">Checked in</Badge>}
                    </div>
                    <p className="text-sm text-gray-500">
                      {patient.age}y • {patient.currentWeight}kg → {patient.goalWeight}kg
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-health-orange">
                      <Flame className="w-4 h-4" />
                      <span className="font-semibold text-sm">{patient.streak}d</span>
                    </div>
                    {lastCheckIn && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {lastCheckIn.followedPlan ? '✅ On plan' : '⚠️ Off plan'}
                      </p>
                    )}
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
