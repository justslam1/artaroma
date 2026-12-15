'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  Building2,
  Truck,
  DollarSign,
  Boxes,
  ShoppingBag,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react';

interface DemoAccount {
  role: string;
  name: string;
  email: string;
  pass: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  target: string;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'SUPER ADMIN',
    name: 'Super Admin HQ',
    email: 'admin@artaroma.co.id',
    pass: 'Artaroma2026!',
    color: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100',
    icon: ShieldCheck,
    target: '/admin',
  },
  {
    role: 'SALES',
    name: 'Rangga Sales Executive',
    email: 'sales@artaroma.com',
    pass: 'sales123',
    color: 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100',
    icon: ShoppingBag,
    target: '/admin/sales-orders',
  },
  {
    role: 'FINANCE',
    name: 'Siti Finance Admin',
    email: 'finance@artaroma.com',
    pass: 'Artaroma2026!',
    color: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
    icon: DollarSign,
    target: '/admin/finance',
  },
  {
    role: 'GUDANG',
    name: 'Bagus Pengelola Gudang',
    email: 'gudang@artaroma.com',
    pass: 'Artaroma2026!',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
    icon: Boxes,
    target: '/admin/stock',
  },
  {
    role: 'KURIR',
    name: 'Agus Subandi (Driver)',
    email: 'agus@artaroma.co.id',
    pass: 'Artaroma2026!',
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
    icon: Truck,
    target: '/courier',
  },
  {
    role: 'CUSTOMER B2B',
    name: 'Budi Santoso (Customer)',
    email: 'budi@parfumerieindah.com',
    pass: 'Artaroma2026!',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
    icon: Building2,
    target: '/customer/catalog',
  },
];

function formatWhatsappHref(rawNumber: string, companyName: string) {
  const digits = rawNumber.replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const text = encodeURIComponent(
    `Halo ${companyName}, saya ingin mendaftar akun mitra B2B.`
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectQuery = searchParams.get('redirect');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);

  const [companyName, setCompanyName] = useState('PT Artaroma Jayatama');
  const [companyTagline, setCompanyTagline] = useState(
    'B2B Fragrance Oil Supplier & Management Hub'
  );
  const [whatsappNumber, setWhatsappNumber] = useState('+62 852-2518-4422');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch company branding
  useEffect(() => {
    fetch('/api/company-settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          if (json.data.company_name) setCompanyName(json.data.company_name);
          if (json.data.company_tagline)
            setCompanyTagline(json.data.company_tagline);
          if (json.data.whatsapp_number)
            setWhatsappNumber(json.data.whatsapp_number);
        }
      })
      .catch((err) => console.warn('Failed to load branding:', err));
  }, []);

  const handleLogin = async (
    e?: React.FormEvent,
    customEmail?: string,
    customPass?: string
  ) => {
    if (e) e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const loginEmail = customEmail || email;
    const loginPass = customPass || password;

    if (!loginEmail || !loginPass) {
      setErrorMessage('Harap masukkan Email/Username dan Password.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });

      const json = await res.json();

      if (json.success) {
        setSuccessMessage(json.message || 'Login berhasil! Mengalihkan...');
        const targetUrl = redirectQuery || json.redirectUrl || '/admin';
        setTimeout(() => {
          router.push(targetUrl);
          router.refresh();
        }, 600);
      } else {
        setErrorMessage(json.message || 'Email atau password tidak sesuai.');
      }
    } catch {
      setErrorMessage(
        'Terjadi kesalahan jaringan atau server database tidak terhubung.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = (acc: DemoAccount) => {
    setEmail(acc.email);
    setPassword(acc.pass);
    handleLogin(undefined, acc.email, acc.pass);
  };

  const whatsappHref = formatWhatsappHref(whatsappNumber, companyName);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/75 via-slate-50/50 to-white flex flex-col relative overflow-hidden">
      {/* Soft Background Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Minimal Top Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-700 bg-white/90 hover:bg-white border border-slate-200/90 px-3.5 py-2 rounded-xl shadow-xs transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>

      {/* Centered Login Container */}
      <div className="flex-1 flex flex-col justify-center items-center px-4 py-8 sm:py-12 relative z-10">
        <div className="max-w-md w-full space-y-6">
          {/* Brand Header */}
          <div className="text-center space-y-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-white px-4 py-2.5 rounded-2xl shadow-sm border border-slate-200/80"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://artaroma.co.id/wp-content/uploads/2022/09/bibit-parfum-laundry.png"
                alt="Artaroma Logo"
                className="h-9 object-contain"
              />
            </Link>
            <h1 className="text-lg font-black text-slate-900 tracking-tight uppercase">
              {companyName}
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide">
              {companyTagline}
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/70 border border-slate-200/90 space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg mb-2">
                <Lock className="w-3 h-3" />
                <span>Akses Mitra & Tim Internal</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Masuk ke Portal Hub
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Gunakan kredensial akun terdaftar Anda untuk melanjutkan.
              </p>
            </div>

            {/* Inactivity Timeout Banner */}
            {searchParams.get('reason') === 'idle_timeout' && !errorMessage && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3.5 rounded-xl flex items-start gap-2.5 text-xs">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Sesi Berakhir Otomatis</div>
                  <div className="text-[11px] text-amber-700 mt-0.5">
                    Sesi Anda telah berakhir secara otomatis karena tidak ada
                    aktivitas. Silakan login kembali demi keamanan akun.
                  </div>
                </div>
              </div>
            )}

            {/* Error Banner */}
            {errorMessage && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl flex items-start gap-2.5 text-xs">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="font-medium">{errorMessage}</div>
              </div>
            )}

            {/* Success Banner */}
            {successMessage && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3.5 rounded-xl flex items-start gap-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="font-medium">{successMessage}</div>
              </div>
            )}

            <form onSubmit={(e) => handleLogin(e)} className="space-y-4 text-xs">
              {/* Email Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="login-email"
                  className="font-bold text-slate-700 block"
                >
                  Email / Username
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="text"
                    required
                    autoFocus
                    placeholder="nama@perusahaan.co.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 focus:outline-none rounded-xl pl-10 pr-4 py-3 text-slate-800 text-xs font-semibold transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="login-password"
                  className="font-bold text-slate-700 block"
                >
                  Kata Sandi (Password)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 focus:outline-none rounded-xl pl-10 pr-11 py-3 text-slate-800 text-xs font-mono font-bold transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? 'Sembunyikan kata sandi'
                        : 'Tampilkan kata sandi'
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 text-xs select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span>Ingat saya selama 7 hari</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-700 hover:bg-blue-800 active:scale-[0.99] text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-700/20 flex items-center justify-center gap-2 transition-all text-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Memverifikasi Akun...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Masuk ke Akun</span>
                  </>
                )}
              </button>
            </form>

            {/* Collapsible Quick Demo Switcher */}
            <div className="border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowDemoAccounts((prev) => !prev)}
                aria-expanded={showDemoAccounts}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>Akun Demo Pengujian Cepat (6 Role)</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    showDemoAccounts ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showDemoAccounts && (
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DEMO_ACCOUNTS.map((acc, idx) => {
                    const Icon = acc.icon;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleQuickDemoLogin(acc)}
                        disabled={isLoading}
                        className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${acc.color} cursor-pointer group disabled:opacity-60`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[10px] font-extrabold tracking-tight block truncate">
                            {acc.role}
                          </span>
                          <Icon className="w-3.5 h-3.5 shrink-0 opacity-80 group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="text-[11px] font-bold mt-1 text-slate-800 truncate">
                          {acc.name.split(' ')[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* New Partner Helper */}
            <div className="text-center text-xs text-slate-500 pt-1">
              Belum memiliki akun mitra B2B?{' '}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-700 hover:underline"
              >
                Daftar via WhatsApp
              </a>
            </div>
          </div>

          {/* Footer info */}
          <div className="text-center text-xs text-slate-400">
            <p>&copy; 2026 {companyName}. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-slate-500 text-xs font-semibold">
              Memuat formulir login...
            </p>
          </div>
        </div>
      }
    >
      <LoginContent />
    </React.Suspense>
  );
}
