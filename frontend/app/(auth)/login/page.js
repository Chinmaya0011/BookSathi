'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CalendarCheck,
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  User,
  Stethoscope,
  Briefcase,
  ShieldCheck,
  Sparkles,
  Zap,
  QrCode,
  CreditCard,
  ArrowLeft,
  CheckCircle2,
  Star,
  LifeBuoy,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import { toast } from 'sonner';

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

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const demoAccounts = [
    {
      role: 'Doctor',
      name: 'Dr. Rajesh Sharma',
      email: 'dr.rajesh@booksaathi.in',
      password: 'Password123',
      icon: Stethoscope,
      badge: 'Clinic Desk',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
    },
    {
      role: 'CA',
      name: 'CA Priya Agarwal',
      email: 'priya.ca@booksaathi.in',
      password: 'Password123',
      icon: Briefcase,
      badge: 'Audit & Tax',
      color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
    },
    {
      role: 'Client',
      name: 'Rahul Sharma',
      email: 'rahul.user@booksaathi.in',
      password: 'User@12345',
      icon: User,
      badge: 'Patient Pass',
      color: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
    },
    {
      role: 'Admin',
      name: 'Command Center',
      email: 'admin@booksaathi.in',
      password: 'Admin@12345',
      icon: ShieldCheck,
      badge: 'Master Control',
      color: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100',
    },
  ];

  const performLogin = async (loginEmail, loginPassword) => {
    setError('');
    setLoading(true);

    try {
      const data = await login(loginEmail, loginPassword);
      toast.success('Signed in successfully');

      const redirectParam =
        typeof window !== 'undefined'
          ? new URLSearchParams(window.location.search).get('redirect')
          : null;

      if (
        redirectParam &&
        redirectParam.startsWith('/') &&
        !redirectParam.startsWith('//') &&
        redirectParam !== '/'
      ) {
        router.push(redirectParam);
      } else if (data?.user?.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Invalid email or password. Please try again.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (demo) => {
    setEmail(demo.email);
    setPassword(demo.password);
    performLogin(demo.email, demo.password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLogin(email, password);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex font-sans select-none antialiased">
      {/* 🌟 LEFT COLUMN: Enterprise Brand Hero & Highlights (lg+) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[48%] relative flex-col justify-between p-10 xl:p-14 bg-gradient-to-br from-[#070b14] via-[#0d1629] to-[#070b14] text-white overflow-hidden border-r border-slate-800/80">
        {/* Subtle Ambient Glow Orbs */}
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
                PRO
              </span>
            </div>
          </Link>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 backdrop-blur-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Bharat&apos;s Smart Practice & Queue Management</span>
          </div>
        </div>

        {/* Center Showcase & Feature Value */}
        <div className="relative z-10 my-auto py-8 space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              Command your appointments, live tokens & revenue in real-time.
            </h1>
            <p className="text-sm xl:text-base text-slate-400 max-w-lg leading-relaxed">
              Designed specifically for Doctors, Clinics, CAs, Advocates, and Independent Practitioners across India.
            </p>
          </div>

          {/* 3 Core Features */}
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/30">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-white">Live Token Queue & Instant Call Next</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Eliminate crowded waiting rooms. Patients track their turn in real-time on mobile.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/30">
                <QrCode className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-white">Branded Link & Acrylic QR Standee</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Share your public booking portal or place our custom acrylic QR standee on your clinic reception desk.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CreditCard className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-bold text-white">Direct UPI Payments & Automated Invoices</h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Instant Cashfree settlement, WhatsApp consultation slips, and tax ledger reports.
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
              &ldquo;BookSaathi has completely eliminated waiting chaos in our clinic. Patients arrive right on their turn, and no-shows dropped by 80%.&rdquo;
            </p>
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10 text-slate-400 text-[11px]">
              <span className="font-bold text-white">Dr. Rajesh Sharma, MD</span>
              <span>•</span>
              <span>Sharma Multispeciality Clinic</span>
            </div>
          </div>
        </div>

        {/* Bottom Security Compliance Bar */}
        <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>256-Bit Bank Grade SSL Encryption</span>
          </div>
          <span>ISO 27001 Ready</span>
        </div>
      </div>

      {/* 🚀 RIGHT COLUMN: Clean, Focused Authentication Form */}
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
            <span>New to BookSaathi? </span>
            <Link
              href="/register"
              className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Create Account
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
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-indigo-700 mb-2">
                <Sparkles className="w-3 h-3 text-indigo-600" />
                <span>Practitioner & Client Portal</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">
                Welcome back
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Sign in to manage appointments, live tokens, and schedules.
              </p>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="mb-5 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2.5 animate-in fade-in duration-150">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="flex-1 leading-snug">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/60 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                  />
                  <span className="text-xs text-slate-600 font-medium">Keep me signed in</span>
                </label>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-98"
              >
                <span>Sign In to Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>

            {/* Divider */}
            <div className="relative flex py-1 items-center my-5">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-3 text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                or continue with
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Single "Continue with Google" Button */}
            <div>
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  handleQuickLogin(demoAccounts[0]); // Doctor
                  toast.success('Signed in with Google Demo');
                }}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 active:scale-98 border border-slate-200/90 text-slate-700 font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer group disabled:opacity-50"
              >
                <GoogleIcon className="w-4 h-4 shrink-0" />
                <span>Continue with Google</span>
              </button>
            </div>

            {/* 1-Tap Demo Credentials Switcher */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>1-Tap Demo Sign-In</span>
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">Instant switch</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {demoAccounts.map((demo, idx) => {
                  const Icon = demo.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={loading}
                      onClick={() => handleQuickLogin(demo)}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all active:scale-95 cursor-pointer disabled:opacity-50 shadow-2xs ${demo.color}`}
                      title={`Login as ${demo.name} (${demo.role})`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-white/80 border border-current/20 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate leading-tight">{demo.role}</p>
                        <p className="text-[10px] opacity-75 truncate leading-tight mt-0.5">{demo.badge}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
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
