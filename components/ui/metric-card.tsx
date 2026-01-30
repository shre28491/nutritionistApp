'use client';

import { ReactNode } from 'react';
import { Card } from './card';

interface MetricCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  unit?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  color: string;
  accent?: 'red' | 'orange' | 'green' | 'blue' | 'purple' | 'pink' | 'teal';
}

export function MetricCard({ icon, label, value, unit, change, changeType, color, accent }: MetricCardProps) {
  return (
    <Card accent={accent} className="flex items-start gap-3">
      <div className="p-2 rounded-xl" style={{ backgroundColor: `${color}15` }}>
        <div style={{ color }}>{icon}</div>
      </div>
      <div className="flex-1">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        <div className="flex items-baseline gap-1 mt-0.5">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
        {change && (
          <p className={`text-xs mt-0.5 ${
            changeType === 'positive' ? 'text-health-green' :
            changeType === 'negative' ? 'text-health-red' :
            'text-gray-500'
          }`}>
            {change}
          </p>
        )}
      </div>
    </Card>
  );
}
