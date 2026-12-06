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
  ArrowLeft,
  CheckCircle2,
  Zap,
  QrCode,
  CreditCard,
  Star,
  LifeBuoy,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const POPULAR_PROFESSIONS = [
  'Doctor',
  'CA',
  'Lawyer',
  'Consultant',
  'Therapist',
  'Trainer',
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
        toast.success('Signed up & signed in via Google (Practice Account)');
        router.push('/dashboard');
      } else {
        await login('rahul.user@booksaathi.in', 'User@12345');
        toast.success('Signed up & signed in via Google (Client Account)');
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
        toast.success('Practice account created! Setting up your desk...');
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
    <div className="min-h-screen w-full bg-slate-50 flex font-sans select-none antialiased">
      {/* 🌟 LEFT COLUMN: Enterprise Brand Hero & Value (lg+) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[48%] relative flex-col justify-between p-10 xl:p-14 bg-gradient-to-br from-[#070b14] via-[#0d1629] to-[#070b14] text-white overflow-hidden border-r border-slate-800/80">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Brand Header */}
        <div className="relative z-10 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
              <CalendarCheck className="w-5 h-5 stroke-[2.25]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-white">
                Book<span className="text-indigo-400">Saathi</span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                REGISTER
              </span>
            </div>
          </Link>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 backdrop-blur-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Join 1,200+ Verified Practitioners Across Bharat</span>
          </div>
        </div>

        {/* Center Showcase */}
        <div className="relative z-10 my-auto py-8 space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              Set up your practice desk in under 60 seconds.
            </h1>
            <p className="text-sm xl:text-base text-slate-400 max-w-lg leading-relaxed">
              Create a personalized booking link, accept direct UPI payments, and manage a real-time token queue with zero tech headaches.
            </p>
          </div>

          {/* 3 Core Highlights */}
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/30">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-white">Queue Tokens or Time Slots</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Flexible scheduling for OPD clinics, client chambers, salons, or coaching sessions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/30">
                <QrCode className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-white">Shareable QR & WhatsApp Passes</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Instant automated WhatsApp confirmations with live token status and PDF fee receipts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CreditCard className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-white">Zero Commission Fees</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  100% of your consultation fees go directly to your bank account via Cashfree UPI.
                </p>
              </div>
            </div>
          </div>

          {/* Social Proof Quote */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-indigo-950/40 border border-indigo-500/20 text-xs">
            <div className="flex items-center gap-1 text-amber-400 mb-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-slate-300 italic leading-relaxed">
              &ldquo;Clients schedule their own slots and pay upfront. No more WhatsApp ping-pong. BookSaathi handles it all automatically.&rdquo;
            </p>
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10 text-slate-400 text-[11px]">
              <span className="font-bold text-white">CA Priya Agarwal</span>
              <span>•</span>
              <span>Agarwal & Associates Advisory</span>
            </div>
          </div>
        </div>

        {/* Bottom Security Compliance Bar */}
        <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>No Credit Card Required • Free 30-Day Setup</span>
          </div>
          <span>ISO 27001 Ready</span>
        </div>
      </div>

      {/* 🚀 RIGHT COLUMN: Clean, Focused Signup Form */}
      <div className="w-full lg:w-1/2 xl:w-[52%] flex flex-col justify-between p-5 sm:p-8 lg:p-12 xl:p-14 overflow-y-auto min-h-screen">
        {/* Top Header Navigation */}
        <div className="flex items-center justify-between gap-4 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          <div className="text-xs text-slate-500">
            <span>Already have an account? </span>
            <Link
              href="/login"
              className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Centered Form Card */}
        <div className="w-full max-w-md mx-auto my-auto py-6">
          {/* Mobile Brand Header (< lg) */}
          <div className="lg:hidden text-center mb-6">
            <Link href="/" className="inline-flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
                <CalendarCheck className="w-4.5 h-4.5" />
              </div>
              <span className="text-xl font-black text-slate-900">
                Book<span className="text-indigo-600">Saathi</span>
              </span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8">
            <div className="mb-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[11px] font-bold text-emerald-700 mb-2">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                <span>Fast 30-Second Registration</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">
                Create your account
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {isPro
                  ? 'Set up your practice desk to accept bookings & queue tokens.'
                  : 'Book instant appointments with verified doctors, CAs & experts.'}
              </p>
            </div>

            {/* Segmented Role Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl mb-5 border border-slate-200/60">
              <button
                type="button"
                onClick={() => setSelectedRole('PROFESSIONAL')}
                className={cn(
                  'flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer select-none',
                  isPro
                    ? 'bg-white text-indigo-700 shadow-2xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <Briefcase className={cn('w-4 h-4', isPro ? 'text-indigo-600' : 'text-slate-400')} />
                <span>Practice / Pro</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('USER')}
                className={cn(
                  'flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer select-none',
                  !isPro
                    ? 'bg-white text-indigo-700 shadow-2xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <UserCheck className={cn('w-4 h-4', !isPro ? 'text-indigo-600' : 'text-slate-400')} />
                <span>Client / Patient</span>
              </button>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="mb-5 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2.5 animate-in fade-in duration-150">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="flex-1 leading-snug">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  {isPro ? 'Full Name & Professional Title' : 'Full Name'} <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    name="name"
                    required
                    placeholder={isPro ? 'e.g. Dr. Rajesh Sharma or CA Priya' : 'e.g. Rahul Sharma'}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Profession Chips (for Professionals) */}
              {isPro && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                    Profession <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_PROFESSIONS.map((p) => {
                      const isSelected = formData.profession === p;
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setFormData({ ...formData, profession: p })}
                          className={cn(
                            'px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer select-none',
                            isSelected
                              ? 'bg-indigo-50 text-indigo-700 border-indigo-300 font-bold shadow-2xs'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                          )}
                        >
                          {p}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="text-xs font-bold text-slate-400 absolute left-3.5 top-3 pointer-events-none font-mono">+91</span>
                  <input
                    name="phone"
                    required
                    maxLength={10}
                    placeholder="98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-11 pr-3.5 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium font-mono"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="At least 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <Button
                  type="submit"
                  loading={loading}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-1.5 active:scale-98 cursor-pointer"
                >
                  <span>{isPro ? 'Create Practice Desk' : 'Create Client Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </form>

            {/* Divider */}
            <div className="relative flex py-1 items-center my-4">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-3 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                or continue with
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Continue with Google Demo Button */}
            <div>
              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleDemoSignup}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 active:scale-98 border border-slate-200/90 text-slate-700 font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer group disabled:opacity-50"
              >
                <GoogleIcon className="w-4 h-4 shrink-0" />
                <span>Continue with Google</span>
              </button>
            </div>

            {/* Legal Terms Disclaimer */}
            <p className="text-[11px] text-slate-400 text-center mt-4 leading-relaxed">
              By creating an account, you agree to BookSaathi&apos;s{' '}
              <Link href="/terms" className="underline hover:text-slate-600">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="underline hover:text-slate-600">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Bottom Help Desk Link */}
        <div className="pt-4 border-t border-slate-200/80 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} BookSaathi. All rights reserved.</span>
          <Link
            href="/dashboard/grievance"
            className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>Need Help? Support Desk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="w-7 h-7 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <RegisterGateway />
    </Suspense>
  );
}
