'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface MacroDonutProps {
  protein: number;
  carbs: number;
  fat: number;
  size?: number;
}

const COLORS = ['#FF3B30', '#FF9500', '#007AFF'];

export function MacroDonut({ protein, carbs, fat, size = 140 }: MacroDonutProps) {
  const data = [
    { name: 'Protein', value: protein, color: COLORS[0] },
    { name: 'Carbs', value: carbs, color: COLORS[1] },
    { name: 'Fat', value: fat, color: COLORS[2] },
  ];

  const total = protein + carbs + fat;

  return (
    <div className="flex items-center gap-4">
      <div style={{ width: size, height: size }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={size * 0.32}
              outerRadius={size * 0.45}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-col gap-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-xs text-gray-500">{d.name}</span>
            <span className="text-xs font-semibold text-gray-900">{d.value}g</span>
            <span className="text-xs text-gray-400">({total > 0 ? Math.round((d.value / total) * 100) : 0}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
