'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/lib/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { TabBar } from '@/components/ui/tab-bar';
import { Home, UtensilsCrossed, ClipboardList, CheckCircle2, LogOut } from 'lucide-react';

const tabs = [
  { label: 'Dashboard', href: '/patient', icon: <Home className="w-5 h-5" /> },
  { label: 'Food Log', href: '/patient/food-log', icon: <UtensilsCrossed className="w-5 h-5" /> },
  { label: 'Diet Plan', href: '/patient/diet-plan', icon: <ClipboardList className="w-5 h-5" /> },
  { label: 'Check-In', href: '/patient/check-in', icon: <CheckCircle2 className="w-5 h-5" /> },
];

export default function PatientLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'patient') {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F2F2F7] pb-20">
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-gray-900">NutriTrack</h1>
          <button onClick={() => { logout(); router.push('/'); }} className="text-gray-400 hover:text-gray-600">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>
      <main className="max-w-lg mx-auto px-4 py-5">
        {children}
      </main>
      <TabBar tabs={tabs} />
    </div>
  );
}
