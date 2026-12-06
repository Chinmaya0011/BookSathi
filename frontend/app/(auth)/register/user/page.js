'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function UserRegisterPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/register?role=user');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-semibold text-slate-500">Opening client registration...</p>
      </div>
    </div>
  );
}
