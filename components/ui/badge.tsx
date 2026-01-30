'use client';

import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'orange' | 'red' | 'blue' | 'gray' | 'purple';
}

const variants = {
  green: 'bg-health-green/10 text-health-green',
  orange: 'bg-health-orange/10 text-health-orange',
  red: 'bg-health-red/10 text-health-red',
  blue: 'bg-health-blue/10 text-health-blue',
  gray: 'bg-gray-100 text-gray-600',
  purple: 'bg-health-purple/10 text-health-purple',
};

export function Badge({ children, variant = 'gray' }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', variants[variant])}>
      {children}
    </span>
  );
}
