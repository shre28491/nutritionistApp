'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/lib/context/auth-context';
import { DataProvider } from '@/lib/context/data-context';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <DataProvider>
        {children}
      </DataProvider>
    </AuthProvider>
  );
}
