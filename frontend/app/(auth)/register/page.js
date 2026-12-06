'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CalendarCheck,
  Lock,
  Mail,
  User,
  ArrowRight,
  Briefcase,
  UserCheck,
  Eye,
  EyeOff,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  Phone,
  LifeBuoy,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const POPULAR_PROFESSIONS = [
  'Doctor',
  'CA / Tax',
  'Lawyer',
  'Consultant',
  'Therapist',
  'Clinic Desk',
  'Other',
];

// Official Multi-Color Google SVG Icon Component
function GoogleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

function RegisterGateway() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, login } = useAuth();

  const roleParam = searchParams.get('role');
  const [selectedRole, setSelectedRole] = useState(
    roleParam === 'user' || roleParam === 'customer' ? 'USER' : 'PROFESSIONAL'
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    profession: 'Doctor',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGoogleDemoSignup = async () => {
    try {
      setLoading(true);
      if (selectedRole === 'PROFESSIONAL') {
        await login('dr.rajesh@booksaathi.in', 'Password123');
        toast.success('Signed in via Google as Practice Account');
        router.push('/dashboard');
      } else {
        await login('rahul.user@booksaathi.in', 'User@12345');
        toast.success('Signed in via Google as Client Account');
        router.push('/dashboard');
      }
    } catch {
      toast.info('Google Sign-In is a UI demo placeholder.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        phone: formData.phone.trim(),
        role: selectedRole,
        ...(selectedRole === 'PROFESSIONAL'
          ? {
              profession: formData.profession,
              specialization: '',
              city: 'Bhubaneswar',
              state: 'Odisha',
            }
          : {
              city: '',
              state: 'Odisha',
            }),
      };

      await register(payload);

      if (selectedRole === 'PROFESSIONAL') {
        toast.success('Practice account created! Welcome to BookSaathi.');
        router.push('/onboarding');
      } else {
        toast.success('Account created successfully!');
        router.push('/dashboard');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Failed to create account. Please verify your details.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const isPro = selectedRole === 'PROFESSIONAL';

  return (
    <div className="min-h-screen lg:h-screen lg:max-h-[100dvh] w-full bg-slate-50 relative flex flex-col justify-between overflow-y-auto lg:overflow-hidden font-sans select-none antialiased p-4 sm:p-6 lg:py-4 lg:px-8">
      {/* Ambient background light orbs */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-100/60 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl" />
      </div>

      {/* 🌟 1. TOP HEADER BAR */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-4 shrink-0 py-1">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30 group-hover:scale-105 transition-transform">
            <CalendarCheck className="w-5 h-5 stroke-[2.25]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tight text-slate-900">
              Book<span className="text-indigo-600">Saathi</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              Free Sign Up
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="hidden sm:inline">Already registered?</span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200/70 px-3 py-1.5 rounded-xl transition-all"
          >
            <span>Sign In</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* 🚀 2. CENTERED AUTH CARD (Strictly fits inside 100vh on desktop) */}
      <main className="w-full max-w-[460px] mx-auto my-auto py-2 sm:py-3 shrink-0">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-5 sm:p-6 lg:p-7">
          {/* Card Header */}
          <div className="mb-3.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[11px] font-bold text-emerald-700 mb-1.5">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>30-Second Practice & Appointment Desk</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">
              Create your account
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isPro
                ? 'Set up your practice desk to accept bookings & live queue tokens.'
                : 'Book instant appointments with verified doctors, CAs & practitioners.'}
            </p>
          </div>

          {/* Segmented Role Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100/90 rounded-xl mb-3 border border-slate-200/60">
            <button
              type="button"
              onClick={() => setSelectedRole('PROFESSIONAL')}
              className={cn(
                'flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer select-none',
                isPro
                  ? 'bg-white text-indigo-700 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <Briefcase className={cn('w-3.5 h-3.5', isPro ? 'text-indigo-600' : 'text-slate-400')} />
              <span>Practice / Pro</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('USER')}
              className={cn(
                'flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer select-none',
                !isPro
                  ? 'bg-white text-indigo-700 shadow-2xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <UserCheck className={cn('w-3.5 h-3.5', !isPro ? 'text-indigo-600' : 'text-slate-400')} />
              <span>Client / Patient</span>
            </button>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-3 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="flex-1 leading-snug">{error}</span>
            </div>
          )}

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-2.5">
            {/* Row 1: Full Name & Phone (2-column grid on sm+) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-0.5 tracking-wide">
                  {isPro ? 'Full Name & Title' : 'Full Name'} <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    name="name"
                    required
                    placeholder={isPro ? 'e.g. Dr. Rajesh Sharma' : 'e.g. Rahul Sharma'}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-8 pr-2.5 py-1.5 bg-slate-50/70 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-0.5 tracking-wide">
                  Mobile (+91) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    name="phone"
                    required
                    maxLength={10}
                    placeholder="98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-8 pr-2.5 py-1.5 bg-slate-50/70 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Email & Password (2-column grid on sm+) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-0.5 tracking-wide">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-8 pr-2.5 py-1.5 bg-slate-50/70 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-0.5 tracking-wide">
                  Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="6+ chars"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-8 pr-8 py-1.5 bg-slate-50/70 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5 rounded hover:bg-slate-100"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Profession Dropdown Selection (Only for Professional, takes 1 neat row) */}
            {isPro && (
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-0.5 tracking-wide">
                  Select Practice Category <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="profession"
                    value={formData.profession}
                    onChange={handleChange}
                    className="w-full px-3 py-1.5 bg-slate-50/70 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-semibold cursor-pointer"
                  >
                    {POPULAR_PROFESSIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Submit CTA Button */}
            <div className="pt-1">
              <Button
                type="submit"
                loading={loading}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
              >
                <span>{isPro ? 'Create Practice Desk' : 'Create Client Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>

          {/* Divider */}
          <div className="relative flex py-1 items-center my-2.5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="flex-shrink mx-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              or
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          {/* Continue with Google */}
          <div>
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleDemoSignup}
              className="w-full flex items-center justify-center gap-2.5 py-2 px-3.5 rounded-xl bg-white hover:bg-slate-50 active:scale-98 border border-slate-200/90 text-slate-700 font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer group disabled:opacity-50"
            >
              <GoogleIcon className="w-4 h-4 shrink-0" />
              <span>Continue with Google</span>
            </button>
          </div>

          {/* Legal Terms Disclaimer */}
          <p className="text-[10px] sm:text-[11px] text-slate-400 text-center mt-2.5 leading-relaxed">
            By creating an account, you agree to BookSaathi&apos;s{' '}
            <Link href="/terms" className="underline hover:text-slate-600">
              Terms
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="underline hover:text-slate-600">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </main>

      {/* 🛡️ 3. BOTTOM TRUST & REASSURANCE FOOTER */}
      <footer className="w-full max-w-5xl mx-auto shrink-0 py-2 border-t border-slate-200/70 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="font-medium text-slate-600">No Credit Card Required • Free Plan Included</span>
        </div>

        <div className="flex items-center gap-4 text-slate-500">
          <span>&copy; {new Date().getFullYear()} BookSaathi</span>
          <Link
            href="/dashboard/grievance"
            className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>Support Desk</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <RegisterGateway />
    </Suspense>
  );
}