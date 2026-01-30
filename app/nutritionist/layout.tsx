'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/lib/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Heart, LogOut, Users } from 'lucide-react';
import Link from 'next/link';

export default function NutritionistLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'nutritionist') {
      router.push('/');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F2F2F7]">
      {/* Top Nav */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/nutritionist" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-health-green to-health-teal flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-semibold text-gray-900">NutriTrack</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/nutritionist" className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition">
              <Users className="w-4 h-4" />
              <span>Patients</span>
            </Link>
            <div className="w-px h-5 bg-gray-200" />
            <span className="text-sm text-gray-500">{user.name}</span>
            <button onClick={() => { logout(); router.push('/'); }} className="text-gray-400 hover:text-gray-600">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-6">
        {children}
      </main>
    </div>
  );
}
