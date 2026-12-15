'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  LogIn,
  ShieldCheck,
  Truck,
  ShoppingBag,
  ArrowRight,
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
  Layers,
} from 'lucide-react';

const PRODUCT_CATEGORIES = [
  {
    title: 'Personal Care',
    subtitle:
      'Formulasi aroma lembut & stabil untuk produk perawatan tubuh dan kecantikan.',
    items: ['Shampo', 'Sabun mandi', 'Kosmetik'],
    icon: Droplets,
    badgeClass: 'bg-rose-50 text-rose-600 border-rose-100',
    dotClass: 'bg-rose-500',
  },
  {
    title: 'Laundry',
    subtitle:
      'Aroma segar tahan lama untuk kebutuhan industri laundry dan deterjen.',
    items: ['Softener', 'Sabun Cuci', 'Parfum Laundry'],
    icon: Wind,
    badgeClass: 'bg-blue-50 text-blue-600 border-blue-100',
    dotClass: 'bg-blue-600',
  },
  {
    title: 'Fine Fragrance',
    subtitle:
      'Konsentrat parfum berkarakter elegan dengan ketahanan wangi optimal.',
    items: ['Cologne', 'Eau De Perfume (EDP)', 'Eau De Toilette (EDT)'],
    icon: Gem,
    badgeClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    dotClass: 'bg-indigo-600',
  },
  {
    title: 'Household',
    subtitle:
      'Aroma bersih dan kuat untuk rangkaian produk pembersih rumah tangga.',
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

export default function HomePage() {
  const [companyName, setCompanyName] = useState('PT Artaroma Jayatama');
  const [companyTagline, setCompanyTagline] = useState(
    'B2B Fragrance Oil Supplier & Management Hub'
  );
  const [warehouseAddress, setWarehouseAddress] = useState(
    'Jl. Elang Raya, Perum Kampoeng Elang Blok A5 Semarang – 50272'
  );
  const [whatsappNumber, setWhatsappNumber] = useState('+62 852-2518-4422');
  const [whatsappCsName, setWhatsappCsName] = useState(
    'Customer Support Artaroma'
  );
  const [deliveryRule, setDeliveryRule] = useState(
    'Max 7 Hari setelah PO diterbitkan'
  );

  useEffect(() => {
    fetch('/api/company-settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          if (json.data.company_name) setCompanyName(json.data.company_name);
          if (json.data.company_tagline)
            setCompanyTagline(json.data.company_tagline);
          if (json.data.warehouse_address)
            setWarehouseAddress(json.data.warehouse_address);
          if (json.data.whatsapp_number)
            setWhatsappNumber(json.data.whatsapp_number);
          if (json.data.whatsapp_cs_name)
            setWhatsappCsName(json.data.whatsapp_cs_name);
          if (json.data.delivery_schedule_rule)
            setDeliveryRule(json.data.delivery_schedule_rule);
        }
      })
      .catch((err) => console.warn('Failed to load branding:', err));
  }, []);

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
            <a
              href="#keunggulan"
              className="hover:text-blue-700 transition-colors"
            >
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
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-xl shadow-sm shadow-blue-700/20 transition-all"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Masuk</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-blue-50/75 via-slate-50/40 to-white border-b border-slate-100"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white border border-blue-200/80 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{companyTagline}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black text-slate-900 tracking-tight leading-[1.14]">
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
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-md shadow-blue-700/20 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk ke Portal</span>
                </Link>
                <a
                  href="#kategori"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-xs transition-all"
                >
                  <span>Lihat Kategori Produk</span>
                  <ArrowRight className="w-4 h-4 text-blue-700" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Daftar Mitra via WA</span>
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

            {/* Right Column: Clean B2B Showcase Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-slate-200/70 border border-slate-200/90 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg mb-1.5">
                      <Layers className="w-3 h-3" />
                      <span>Lini Aplikasi Fragrance</span>
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Solusi Aroma Lengkap B2B
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <a
                        key={cat.title}
                        href="#kategori"
                        className="p-3.5 rounded-2xl bg-slate-50/80 hover:bg-blue-50/60 border border-slate-200/70 hover:border-blue-200 transition-all group"
                      >
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-2.5 ${cat.badgeClass}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="text-xs font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {cat.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                          {cat.items.join(', ')}
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 space-y-2">
                  <div className="text-xs font-bold text-slate-800">
                    Sudah terdaftar sebagai mitra atau tim internal?
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Masuk ke Portal Hub untuk mengakses katalog harga grosir,
                    pemesanan online, dan pelacakan pengiriman.
                  </p>
                  <Link
                    href="/login"
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-md shadow-blue-700/20 transition-all"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Masuk ke Portal Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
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
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Login ke Katalog</span>
              </Link>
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
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-blue-800/60 hover:bg-blue-800 text-white border border-white/25 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk Portal</span>
              </Link>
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
