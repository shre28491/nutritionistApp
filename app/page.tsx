'use client';

import { useAuth } from '@/lib/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Heart, Stethoscope, User } from 'lucide-react';

export default function LoginPage() {
  const { user, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push(user.role === 'nutritionist' ? '/nutritionist' : '/patient');
    }
  }, [user, router]);

  const handleLogin = (role: 'nutritionist' | 'patient') => {
    login(role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'linear-gradient(135deg, #F2F2F7 0%, #E5E5EA 100%)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-[22px] bg-gradient-to-br from-health-green to-health-teal shadow-lg mb-5">
            <Heart className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">NutriTrack</h1>
          <p className="text-gray-500 mt-2">Smart nutrition management</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleLogin('nutritionist')}
            className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all flex items-center gap-4 group"
          >
            <div className="p-3 rounded-xl bg-health-blue/10 group-hover:bg-health-blue/20 transition-colors">
              <Stethoscope className="w-7 h-7 text-health-blue" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900 text-lg">Nutritionist</p>
              <p className="text-sm text-gray-500">Manage clients & diet plans</p>
            </div>
          </button>

          <button
            onClick={() => handleLogin('patient')}
            className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all flex items-center gap-4 group"
          >
            <div className="p-3 rounded-xl bg-health-green/10 group-hover:bg-health-green/20 transition-colors">
              <User className="w-7 h-7 text-health-green" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900 text-lg">Patient</p>
              <p className="text-sm text-gray-500">Track food & view your plan</p>
            </div>
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">Prototype — select a role to continue</p>
      </div>
    </div>
  );
}
