'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  accent?: 'red' | 'orange' | 'green' | 'blue' | 'purple' | 'pink' | 'teal';
  onClick?: () => void;
}

const accentColors = {
  red: 'border-l-health-red',
  orange: 'border-l-health-orange',
  green: 'border-l-health-green',
  blue: 'border-l-health-blue',
  purple: 'border-l-health-purple',
  pink: 'border-l-health-pink',
  teal: 'border-l-health-teal',
};

export function Card({ children, className, accent, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white rounded-2xl shadow-sm border border-gray-100 p-5',
        accent && `border-l-4 ${accentColors[accent]}`,
        onClick && 'cursor-pointer hover:shadow-md transition-shadow',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mb-3', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn('text-sm font-semibold text-gray-500 uppercase tracking-wide', className)}>{children}</h3>;
}
