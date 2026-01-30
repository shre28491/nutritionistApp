'use client';

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine } from 'recharts';

interface CalorieBarProps {
  data: { label: string; calories: number }[];
  target?: number;
  height?: number;
}

export function CalorieBar({ data, target, height = 160 }: CalorieBarProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} width={35} />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }}
          formatter={(value) => [`${value} kcal`, 'Calories']}
        />
        <Bar dataKey="calories" fill="#34C759" radius={[6, 6, 0, 0]} />
        {target && <ReferenceLine y={target} stroke="#FF9500" strokeDasharray="4 4" strokeWidth={2} />}
      </BarChart>
    </ResponsiveContainer>
  );
}
