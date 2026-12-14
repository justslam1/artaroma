'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  MapPin,
  Clock,
  Droplets,
  Wind,
  Gem,
  Home,
  Check,
  BadgeCheck,
  Phone,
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

const PRODUCT_CATEGORIES = [
  {
    title: 'Personal Care',
    subtitle: 'Formulasi aroma lembut & stabil untuk produk perawatan tubuh dan kecantikan.',
    items: ['Shampo', 'Sabun mandi', 'Kosmetik'],
    icon: Droplets,
    badgeClass: 'bg-rose-50 text-rose-600 border-rose-100',
    dotClass: 'bg-rose-500',
  },
  {
    title: 'Laundry',
    subtitle: 'Aroma segar tahan lama untuk kebutuhan industri laundry dan deterjen.',
    items: ['Softener', 'Sabun Cuci', 'Parfum Laundry'],
    icon: Wind,
    badgeClass: 'bg-blue-50 text-blue-600 border-blue-100',
    dotClass: 'bg-blue-600',
  },
  {
    title: 'Fine Fragrance',
    subtitle: 'Konsentrat parfum berkarakter elegan dengan ketahanan wangi optimal.',
    items: ['Cologne', 'Eau De Perfume (EDP)', 'Eau De Toilette (EDT)'],
    icon: Gem,
    badgeClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    dotClass: 'bg-indigo-600',
  },
  {
    title: 'Household',
    subtitle: 'Aroma bersih dan kuat untuk rangkaian produk pembersih rumah tangga.',
    items: [
      'Pembersih lantai',
      'Shampo mobil',
      'Pembersih kaca',
      'Cuci piring',
      'Karbol',
    ],
    icon: Home,
    badgeClass: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    dotClass: 'bg-emerald-600',
  },
];

const ADVANTAGES = [
  {
    title: 'Kontrol Mutu FEFO',
    desc: 'Pengelolaan stok berbasis First Expired, First Out untuk menjamin kesegaran dan konsistensi aroma setiap batch.',
    icon: ShieldCheck,
  },
  {
    title: 'Portal Order B2B Mandiri',
    desc: 'Akses katalog khusus mitra, pemesanan presisi per kilogram, serta unduh faktur & surat jalan PDF secara instan.',
    icon: ShoppingBag,
  },
  {
    title: 'Pengiriman Terpantau & POD',
    desc: 'Pengiriman terjadwal dengan pelacakan status real-time dan bukti serah terima digital (Proof of Delivery).',
    icon: Truck,
  },
  {
    title: 'Skema Pembayaran Fleksibel',
    desc: 'Mendukung transaksi grosir B2B dengan termin pembayaran (TOP) dan limit kredit terkelola bagi mitra terdaftar.',
    icon: BadgeCheck,
  },
];

const PARTNER_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Registrasi',
    desc: 'Hubungi tim CS via WhatsApp untuk kebutuhan kategori aroma, permintaan sampel, dan pendaftaran akun mitra.',
  },
  {
    step: '02',
    title: 'Aktivasi Akun Portal',
    desc: 'Tim kami memverifikasi data usaha Anda dan mengaktifkan akses katalog serta daftar harga grosir khusus.',
  },
  {
    step: '03',
    title: 'Pemesanan Online B2B',
    desc: 'Login ke Portal Hub, pilih produk dan kuantitas sesuai kebutuhan produksi, lalu kirim Sales Order kapan saja.',
  },
  {
    step: '04',
    title: 'Pengiriman Terjadwal',
    desc: 'Pesanan disiapkan tim gudang FEFO dan dikirim sesuai jadwal hingga diterima lengkap di lokasi Anda.',
  },
];

function formatWhatsappHref(rawNumber: string, companyName: string) {
  const digits = rawNumber.replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const text = encodeURIComponent(
    `Halo ${companyName}, saya tertarik untuk informasi katalog bibit parfum & pendaftaran akun mitra B2B.`
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectQuery = searchParams.get('redirect');
  const emailInputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);

  const [companyName, setCompanyName] = useState('PT Artaroma Jayatama');
  const [companyTagline, setCompanyTagline] = useState(
    'B2B Fragrance Oil Supplier & Management Hub'
  );
  const [warehouseAddress, setWarehouseAddress] = useState(
    'Jl. Elang Raya, Perum Kampoeng Elang Blok A5 Semarang – 50272'
  );
  const [whatsappNumber, setWhatsappNumber] = useState('+62 852-2518-4422');
  const [whatsappCsName, setWhatsappCsName] = useState('Customer Support Artaroma');
  const [deliveryRule, setDeliveryRule] = useState('Max 7 Hari setelah PO diterbitkan');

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
          if (json.data.company_tagline) setCompanyTagline(json.data.company_tagline);
          if (json.data.warehouse_address) setWarehouseAddress(json.data.warehouse_address);
          if (json.data.whatsapp_number) setWhatsappNumber(json.data.whatsapp_number);
          if (json.data.whatsapp_cs_name) setWhatsappCsName(json.data.whatsapp_cs_name);
          if (json.data.delivery_schedule_rule) setDeliveryRule(json.data.delivery_schedule_rule);
        }
      })
      .catch((err) => console.warn('Failed to load branding:', err));
  }, []);

  const focusLoginForm = () => {
    const el = document.getElementById('login-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      emailInputRef.current?.focus();
    }, 350);
  };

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
    <div className="min-h-screen bg-white text-slate-800 flex flex-col scroll-smooth">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://artaroma.co.id/wp-content/uploads/2022/09/bibit-parfum-laundry.png"
              alt="Artaroma Logo"
              className="h-9 object-contain shrink-0"
            />
            <div className="hidden sm:block leading-tight truncate">
              <div className="text-sm font-extrabold text-slate-900 tracking-tight truncate">
                {companyName}
              </div>
              <div className="text-[11px] font-medium text-slate-500 truncate">
                B2B Fragrance Oil Portal
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600">
            <a href="#kategori" className="hover:text-blue-700 transition-colors">
              Kategori Produk
            </a>
            <a href="#keunggulan" className="hover:text-blue-700 transition-colors">
              Keunggulan
            </a>
            <a href="#alur" className="hover:text-blue-700 transition-colors">
              Cara Bermitra
            </a>
            <a href="#kontak" className="hover:text-blue-700 transition-colors">
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-2 rounded-xl transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Hubungi CS</span>
            </a>
            <button
              type="button"
              onClick={focusLoginForm}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-xl shadow-sm shadow-blue-700/20 transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Masuk</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section + Login Form */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-blue-50/75 via-slate-50/40 to-white border-b border-slate-100"
      >
        {/* Soft Decorative Accents */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Landing Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white border border-blue-200/80 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{companyTagline}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-tight leading-[1.15]">
                  Supplier Bibit Parfum &{' '}
                  <span className="text-blue-700">Fragrance Oil B2B</span>{' '}
                  Terpercaya untuk Bisnis Anda
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  <strong>{companyName}</strong> menyediakan konsentrat fragrance
                  berkualitas tinggi untuk kebutuhan produksi{' '}
                  <span className="font-semibold text-slate-800">
                    Personal Care, Laundry, Fine Fragrance,
                  </span>{' '}
                  hingga{' '}
                  <span className="font-semibold text-slate-800">Household</span>{' '}
                  — didukung portal pemesanan B2B yang transparan, presisi, dan
                  terjadwal.
                </p>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#kategori"
                  className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-md shadow-blue-700/20 transition-all"
                >
                  <span>Lihat Kategori Produk</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-xs transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Daftar Mitra via WhatsApp</span>
                </a>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                  <div className="text-sm font-extrabold text-slate-900">
                    4 Lini Industri
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Personal Care, Laundry, Fine Fragrance & Household
                  </div>
                </div>
                <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                  <div className="text-sm font-extrabold text-slate-900">
                    Standar FEFO
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Kualitas batch terkontrol & kesegaran aroma terjaga
                  </div>
                </div>
                <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                  <div className="text-sm font-extrabold text-slate-900">
                    Pengiriman Terjadwal
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {deliveryRule}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Login Card */}
            <div id="login-card" className="lg:col-span-5">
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
                    Gunakan kredensial akun terdaftar Anda untuk mengakses katalog
                    grosir, pesanan, atau dashboard operasional.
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
                        ref={emailInputRef}
                        type="text"
                        required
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
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section id="kategori" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
              Kategori Produk
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Ragam Aplikasi Fragrance Oil untuk Berbagai Kebutuhan Industri
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kami menyediakan pilihan bibit parfum dan konsentrat aroma siap pakai
              yang dirancang khusus untuk kestabilan formulasi produk Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCT_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/60 transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center ${cat.badgeClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-slate-200/70">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${cat.dotClass}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Member Catalog Callout */}
          <div className="bg-blue-50/80 border border-blue-200/70 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-slate-900">
                Ingin melihat katalog lengkap & daftar harga grosir B2B?
              </div>
              <p className="text-xs text-slate-600">
                Daftar harga grosir, ketersediaan stok batch, dan pemesanan online
                tersedia eksklusif untuk mitra terdaftar di Portal Hub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={focusLoginForm}
                className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Login ke Katalog</span>
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Minta Pricelist</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Artaroma Section */}
      <section
        id="keunggulan"
        className="py-16 lg:py-20 bg-slate-50/80 border-y border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
              Keunggulan Bermitra
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Sistem Distribusi B2B yang Dirancang untuk Kelancaran Produksi
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dari kontrol kualitas bahan baku hingga pengiriman ke gudang Anda,
              setiap proses tercatat rapi dalam satu ekosistem terintegrasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {adv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Partner Section */}
      <section id="alur" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
              Cara Bermitra
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Mulai Pemesanan B2B dalam 4 Langkah Mudah
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNER_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 space-y-3"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-700 text-white text-xs font-black">
                  {item.step}
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-3xl p-7 sm:p-10 text-white shadow-xl shadow-blue-700/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                Siap Mengembangkan Lini Produk dengan Aroma Berkualitas?
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Konsultasikan kebutuhan bibit parfum Personal Care, Laundry, Fine
                Fragrance, maupun Household bersama tim {companyName}.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs text-blue-100 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                  Konsultasi Aroma Gratis
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                  Harga Grosir B2B
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                  Dukungan Pengiriman Nasional
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-blue-700 text-xs sm:text-sm font-extrabold px-5 py-3 rounded-xl shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Hubungi via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={focusLoginForm}
                className="inline-flex items-center gap-2 bg-blue-800/60 hover:bg-blue-800 text-white border border-white/25 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk Portal</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer
        id="kontak"
        className="mt-auto bg-slate-50 border-t border-slate-200/90 text-slate-600"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://artaroma.co.id/wp-content/uploads/2022/09/bibit-parfum-laundry.png"
                  alt="Artaroma Logo"
                  className="h-8 object-contain"
                />
                <span className="text-sm font-extrabold text-slate-900">
                  {companyName}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {companyTagline}. Mitra penyedia bibit parfum dan fragrance oil
                untuk kebutuhan industri dan manufaktur di Indonesia.
              </p>
            </div>

            {/* Warehouse Address */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                Gudang & Operasional
              </h4>
              <div className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>{warehouseAddress}</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>Pengiriman: {deliveryRule}</span>
              </div>
            </div>

            {/* Contact CS */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                Layanan Pelanggan
              </h4>
              <div className="flex items-center gap-2.5 text-xs text-slate-600">
                <Phone className="w-4 h-4 text-blue-700 shrink-0" />
                <span>
                  {whatsappCsName} —{' '}
                  <strong className="text-slate-800">{whatsappNumber}</strong>
                </span>
              </div>
              <div className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-2 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat WhatsApp Sekarang</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>&copy; 2026 {companyName}. All Rights Reserved.</p>
            <p>Portal B2B Fragrance Oil &amp; Management Hub</p>
          </div>
        </div>
      </footer>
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
              Memuat halaman login...
            </p>
          </div>
        </div>
      }
    >
      <LoginContent />
    </React.Suspense>
  );
}
