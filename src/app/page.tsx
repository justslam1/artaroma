'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  MessageCircle,
} from 'lucide-react';

const COLLECTION_ITEMS = [
  {
    category: 'PERSONAL CARE',
    application: 'Shampo · Hair Care',
    title: 'Botanical Clean & Silk',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-personal-care.jpg',
  },
  {
    category: 'LAUNDRY',
    application: 'Parfum Laundry',
    title: 'Fresh Linen Concentrate',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-laundry.jpg',
  },
  {
    category: 'FINE FRAGRANCE',
    application: 'Eau De Perfume (EDP)',
    title: 'Amber Woods & Oud',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-fine-fragrance.jpg',
  },
  {
    category: 'HOUSEHOLD',
    application: 'Pembersih Lantai · Karbol',
    title: 'Eucalyptus Pine Reserve',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-household.jpg',
  },
  {
    category: 'PERSONAL CARE',
    application: 'Sabun Mandi · Kosmetik',
    title: 'Velvet Musk & Floral',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-personal-care.jpg',
  },
  {
    category: 'LAUNDRY',
    application: 'Softener · Sabun Cuci',
    title: 'Pure Cotton & Blossom',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-laundry.jpg',
  },
  {
    category: 'FINE FRAGRANCE',
    application: 'Eau De Toilette (EDT) · Cologne',
    title: 'Citrus Bergamot & Cedar',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-fine-fragrance.jpg',
  },
  {
    category: 'HOUSEHOLD',
    application: 'Shampo Mobil · Kaca · Cuci Piring',
    title: 'Zesty Lime & Ocean Mist',
    meta: 'B2B Grosir · Login untuk Harga',
    image: '/images/landing/cat-household.jpg',
  },
];

const UNIVERSE_CATEGORIES = [
  {
    title: 'Personal Care',
    items: 'Shampo, Sabun mandi, Kosmetik.',
    image: '/images/landing/universe-personal-care.jpg',
  },
  {
    title: 'Laundry',
    items: 'Softener, Sabun Cuci, Parfum Laundry.',
    image: '/images/landing/universe-laundry.jpg',
  },
  {
    title: 'Fine Fragrance',
    items: 'Cologne, Eau De Perfume (EDP), Eau De Toilette (EDT).',
    image: '/images/landing/universe-fine-fragrance.jpg',
  },
  {
    title: 'Household',
    items: 'Pembersih lantai, Shampo mobil, Pembersih kaca, Cuci piring, Karbol.',
    image: '/images/landing/universe-household.jpg',
  },
];

const SPOTLIGHT_SLIDES = [
  {
    badge: 'B2B SIGNATURE',
    title: 'ARTAROMA FINE FRAGRANCE CONCENTRATE',
    subtitle: 'Cologne · Eau De Perfume (EDP) · Eau De Toilette (EDT)',
    image: '/images/landing/hero-banner.jpg',
    cardImage: '/images/landing/cat-fine-fragrance.jpg',
  },
  {
    badge: 'INDUSTRIAL GRADE',
    title: 'LAUNDRY & FABRIC CARE SERIES',
    subtitle: 'Softener · Sabun Cuci · Parfum Laundry Tahan Lama',
    image: '/images/landing/cat-laundry.jpg',
    cardImage: '/images/landing/cat-laundry.jpg',
  },
  {
    badge: 'CARE & HOME',
    title: 'PERSONAL CARE & HOUSEHOLD ESSENCE',
    subtitle: 'Shampo · Sabun · Kosmetik · Pembersih Rumah Tangga',
    image: '/images/landing/cat-household.jpg',
    cardImage: '/images/landing/cat-personal-care.jpg',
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

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollAnimRef = useRef<number | null>(null);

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

  useEffect(() => {
    const sectionIds = ['collection', 'universe', 'dive-deeper', 'partner'];

    const onScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      // Determine active section based on viewport position below 80px navbar
      const threshold = 160;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current);
      }
    };
  }, []);

  const handleGlideScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const navbarOffset = 80;
    let targetY = 0;

    if (targetId !== 'top') {
      const el = document.getElementById(targetId);
      if (!el) return;
      targetY = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - navbarOffset
      );
    }

    if (scrollAnimRef.current !== null) {
      cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    const duration = Math.min(850, Math.max(600, Math.abs(distance) * 0.45));
    const startTime = performance.now();

    const cancelOnUserInput = () => {
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current);
        scrollAnimRef.current = null;
      }
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
    };

    window.addEventListener('wheel', cancelOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true });

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        scrollAnimRef.current = requestAnimationFrame(step);
      } else {
        scrollAnimRef.current = null;
        cleanupListeners();
      }
    };

    scrollAnimRef.current = requestAnimationFrame(step);
  };

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const offset = carouselRef.current.clientWidth * 0.75;
    carouselRef.current.scrollBy({
      left: dir === 'left' ? -offset : offset,
      behavior: 'smooth',
    });
  };

  const prevSlide = () => {
    setSpotlightIndex((prev) =>
      prev === 0 ? SPOTLIGHT_SLIDES.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setSpotlightIndex((prev) =>
      prev === SPOTLIGHT_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const activeSlide = SPOTLIGHT_SLIDES[spotlightIndex];
  const whatsappHref = formatWhatsappHref(whatsappNumber, companyName);

  const diveDeeperCards = [
    {
      title: 'FEFO Standard',
      desc: 'Pengelolaan batch berbasis First Expired, First Out untuk kesegaran aroma yang konsisten.',
      image: '/images/landing/studio-library.jpg',
    },
    {
      title: 'B2B Portal Hub',
      desc: 'Pemesanan grosir presisi per kilogram, riwayat Sales Order, hingga faktur PDF instan.',
      image: '/images/landing/cat-fine-fragrance.jpg',
    },
    {
      title: 'Tracked Delivery',
      desc: `Pengiriman terjadwal (${deliveryRule}) dengan pelacakan status dan bukti serah terima digital.`,
      image: '/images/landing/cat-laundry.jpg',
    },
    {
      title: 'Flexible Partnership',
      desc: 'Dukungan konsultasi aroma, sampel formulasi, serta skema termin pembayaran (TOP) untuk mitra.',
      image: '/images/landing/cat-personal-care.jpg',
    },
  ];

  const solidHeader = isScrolled || mobileMenuOpen;

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col scroll-smooth selection:bg-[#1A1A1A] selection:text-white">
      {/* Sticky Transparent-to-White Editorial Header (80px) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solidHeader
            ? 'bg-white text-[#1A1A1A] border-b border-neutral-200/80 shadow-xs'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-1.5 -ml-1.5 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleGlideScroll(e, 'top')}
            className="flex items-center gap-3 tracking-[0.22em] font-semibold text-base sm:text-lg uppercase"
          >
            <span>ARTAROMA</span>
          </a>

          {/* Center Single-Row Navigation */}
          <nav className="hidden md:flex items-center gap-9 text-[13px] font-normal tracking-wide">
            {[
              { id: 'collection', label: 'Collection' },
              { id: 'universe', label: 'Universe' },
              { id: 'dive-deeper', label: 'Dive Deeper' },
              { id: 'partner', label: 'Warehouse & Partner' },
            ].map((nav) => {
              const isActive = activeSection === nav.id;
              return (
                <a
                  key={nav.id}
                  href={`#${nav.id}`}
                  onClick={(e) => handleGlideScroll(e, nav.id)}
                  className={`relative py-1 transition-opacity ${
                    isActive ? 'opacity-100 font-medium' : 'hover:opacity-65'
                  }`}
                >
                  <span>{nav.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-all duration-300 origin-left ${
                      solidHeader ? 'bg-[#1A1A1A]' : 'bg-white'
                    } ${isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Utility Cluster */}
          <div className="flex items-center gap-5 sm:gap-7 text-[13px] font-normal">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-block pb-0.5 border-b transition-opacity hover:opacity-65 ${
                solidHeader ? 'border-[#1A1A1A]/40' : 'border-white/50'
              }`}
            >
              WhatsApp CS
            </a>
            <Link
              href="/login"
              className={`px-5 py-2 text-xs font-medium tracking-wider uppercase transition-all ${
                solidHeader
                  ? 'bg-[#1A1A1A] text-white hover:bg-neutral-800'
                  : 'bg-white/15 backdrop-blur-md border border-white/40 text-white hover:bg-white hover:text-[#1A1A1A]'
              }`}
            >
              Masuk
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white text-[#1A1A1A] border-t border-neutral-200 px-6 py-6 space-y-4 text-sm">
            {[
              { id: 'collection', label: 'Collection' },
              { id: 'universe', label: 'Universe' },
              { id: 'dive-deeper', label: 'Dive Deeper' },
              { id: 'partner', label: 'Warehouse & Partner' },
            ].map((nav) => {
              const isActive = activeSection === nav.id;
              return (
                <a
                  key={nav.id}
                  href={`#${nav.id}`}
                  onClick={(e) => handleGlideScroll(e, nav.id)}
                  className={`flex items-center justify-between py-1.5 border-b ${
                    isActive
                      ? 'border-[#1A1A1A] font-medium text-[#1A1A1A]'
                      : 'border-neutral-100 text-neutral-600'
                  }`}
                >
                  <span>{nav.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
                  )}
                </a>
              );
            })}
            <div className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center border border-[#1A1A1A] text-[#1A1A1A] py-3 text-xs uppercase tracking-widest font-medium"
              >
                WhatsApp CS
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 1. Full-Bleed Dark Editorial Hero Banner */}
      <section
        id="top"
        className="relative w-full h-[90vh] min-h-[620px] max-h-[900px] bg-[#1A1A1A] overflow-hidden flex items-end"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/landing/hero-banner.jpg"
          alt="Artaroma Fragrance Oil Studio"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-right"
        />
        {/* Left-to-right editorial charcoal vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/45 to-[#1A1A1A]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-[#1A1A1A]/35" />

        <div className="relative z-10 max-w-[90rem] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/70">
              {companyName} &mdash; {companyTagline}
            </p>

            <h1 className="text-white leading-[1.08]">
              <span className="font-serif font-normal text-4xl sm:text-5xl lg:text-6xl">
                Hadirkan Wangi{' '}
              </span>
              <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-6xl text-white/85">
                yang
              </span>
              <span className="block font-sans font-semibold uppercase tracking-[0.06em] text-4xl sm:text-5xl lg:text-6xl mt-2">
                SELALU DIINGAT
              </span>
            </h1>

            <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-lg font-normal">
              Supplier bibit parfum &amp; konsentrat fragrance oil B2B untuk
              Personal Care, Laundry, Fine Fragrance, dan Household dengan
              standar mutu FEFO.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#universe"
                onClick={(e) => handleGlideScroll(e, 'universe')}
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/35 text-white text-xs tracking-[0.14em] uppercase px-8 py-3.5 transition-all"
              >
                Explore More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Collection Horizontal Carousel */}
      <section
        id="collection"
        className="w-full bg-white py-20 lg:py-24 border-b border-neutral-100"
      >
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] tracking-tight">
                Collection
              </h2>
              <p className="text-sm text-[#767676] leading-relaxed">
                Step into the Artaroma Universe, where every fragrance oil is
                formulated with distinct character for your industrial line.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Sebelumnya"
                className="w-10 h-10 border border-neutral-200 bg-white hover:border-[#1A1A1A] text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Berikutnya"
                className="w-10 h-10 border border-neutral-200 bg-white hover:border-[#1A1A1A] text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Product Strip */}
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {COLLECTION_ITEMS.map((item, idx) => (
              <Link
                key={idx}
                href="/login"
                className="group shrink-0 w-[72vw] sm:w-[260px] lg:w-[265px] snap-start flex flex-col"
              >
                <div className="relative aspect-square w-full bg-[#F5F5F5] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 text-[#1A1A1A] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 font-medium">
                    {item.category}
                  </span>
                </div>
                <div className="pt-4 text-center space-y-1 px-1">
                  <div className="text-[11px] text-[#767676] tracking-wide">
                    {item.application}
                  </div>
                  <div className="text-sm font-medium text-[#1A1A1A] group-hover:underline underline-offset-4">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#767676]">{item.meta}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Category Showcase — "Universe" (4-Column Square Photo Cards) */}
      <section id="universe" className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="space-y-2 max-w-xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] tracking-tight">
              Universe
            </h2>
            <p className="text-sm text-[#767676] leading-relaxed">
              Empat kategori utama aplikasi fragrance oil untuk kebutuhan
              produksi skala UMKM hingga manufaktur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {UNIVERSE_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                href="/login"
                className="group relative aspect-square rounded-lg overflow-hidden bg-[#F5F5F5] block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white space-y-1.5">
                  <h3 className="text-lg font-medium tracking-wide">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {cat.items}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Bleed Product Spotlight Banner (HMNS Product Hero Banner) */}
      <section className="relative w-full h-[640px] lg:h-[760px] bg-[#1A1A1A] overflow-hidden flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeSlide.image}
          alt={activeSlide.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/75 via-[#1A1A1A]/30 to-transparent" />

        <div className="relative z-10 max-w-[90rem] w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Floating Left Vertical Spotlight Card */}
          <div className="w-full max-w-[300px] sm:max-w-[320px] space-y-3">
            <div className="bg-white p-3">
              <div className="aspect-square w-full bg-[#F5F5F5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSlide.cardImage}
                  alt={activeSlide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-[#1A1A1A]/65 backdrop-blur-md border border-white/20 p-5 text-white space-y-1.5">
              <div className="text-[10px] tracking-[0.2em] uppercase text-white/70">
                {activeSlide.badge}
              </div>
              <div className="text-sm font-medium uppercase tracking-[0.06em] leading-snug">
                {activeSlide.title}
              </div>
              <div className="text-xs text-white/75 leading-relaxed">
                {activeSlide.subtitle}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Right Slide Controls */}
        <div className="absolute bottom-8 right-5 sm:right-8 lg:right-12 z-10 flex items-center gap-2">
          <span className="text-xs text-white/75 tracking-widest mr-2">
            0{spotlightIndex + 1} / 0{SPOTLIGHT_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide sebelumnya"
            className="w-10 h-10 bg-[#1A1A1A]/60 hover:bg-[#1A1A1A] backdrop-blur-md border border-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide berikutnya"
            className="w-10 h-10 bg-[#1A1A1A]/60 hover:bg-[#1A1A1A] backdrop-blur-md border border-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. Editorial Discovery Grid — "Dive Deeper" */}
      <section id="dive-deeper" className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="space-y-2 max-w-xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] tracking-tight">
              Dive Deeper
            </h2>
            <p className="text-sm text-[#767676] leading-relaxed">
              Lebih dari sekadar pemasok bahan baku. Kenali ekosistem distribusi
              B2B Artaroma satu per satu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {diveDeeperCards.map((card) => (
              <Link
                key={card.title}
                href="/login"
                className="group relative aspect-square rounded-lg overflow-hidden bg-[#1A1A1A] block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white space-y-1.5">
                  <h3 className="text-base font-medium tracking-wide">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/75 leading-relaxed line-clamp-2">
                    {card.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 50/50 Asymmetric Split Section — Warehouse & Official Partner */}
      <section
        id="partner"
        className="w-full bg-white py-16 lg:py-24 border-t border-neutral-100"
      >
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            {/* Left Portrait Architectural Photo */}
            <div className="aspect-[3/4] w-full bg-[#F5F5F5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/landing/studio-library.jpg"
                alt="Artaroma Fragrance Library & Warehouse"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Editorial Copy & Underlined Action Rows */}
            <div className="max-w-lg space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-normal text-[#1A1A1A] leading-[1.18] tracking-tight">
                Find {companyName} Warehouse &amp; B2B Partnership
              </h2>

              <div className="space-y-4 text-sm text-[#555555] leading-relaxed">
                <p>
                  Kunjungi fasilitas operasional kami atau mulai kemitraan B2B
                  secara langsung. Tim kami siap membantu konsultasi pemilihan
                  karakter aroma, pengiriman sampel, hingga pengadaan berkala
                  untuk lini Personal Care, Laundry, Fine Fragrance, dan
                  Household Anda.
                </p>
                <p>
                  <strong className="font-medium text-[#1A1A1A]">
                    Gudang &amp; Operasional:
                  </strong>{' '}
                  {warehouseAddress}.
                  <br />
                  <strong className="font-medium text-[#1A1A1A]">
                    Standar Pengiriman:
                  </strong>{' '}
                  {deliveryRule}.
                </p>
              </div>

              <div className="pt-4 space-y-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 border-b border-[#1A1A1A]/25 hover:border-[#1A1A1A] text-sm font-normal text-[#1A1A1A] transition-colors"
                >
                  <span>
                    Hubungi {whatsappCsName} ({whatsappNumber})
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Deep Charcoal Dark Footer */}
      <footer className="mt-auto w-full bg-[#1A1A1A] text-white">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left Philosophy & Brand */}
            <div className="lg:col-span-5 space-y-8">
              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                Crafted for Business. Mitra penyedia bibit parfum dan fragrance
                oil yang membantu setiap produk Anda tampil berkarakter,
                konsisten, dan selalu diingat.
              </p>

              <div className="space-y-2">
                <div className="text-2xl sm:text-3xl font-semibold tracking-[0.22em] uppercase">
                  ARTAROMA
                </div>
                <p className="text-xs text-white/45">
                  Copyright &copy; 2026 {companyName}. All rights reserved.
                </p>
              </div>
            </div>

            {/* Right 3 Link Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
              <div className="space-y-3.5">
                <h4 className="text-[11px] uppercase tracking-[0.16em] text-white/45 font-medium">
                  Connect
                </h4>
                <ul className="space-y-2.5 text-white/80">
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      WhatsApp CS
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Permintaan Sampel
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <h4 className="text-[11px] uppercase tracking-[0.16em] text-white/45 font-medium">
                  Universe
                </h4>
                <ul className="space-y-2.5 text-white/80">
                  <li>
                    <a
                      href="#universe"
                      onClick={(e) => handleGlideScroll(e, 'universe')}
                      className="hover:text-white transition-colors"
                    >
                      Personal Care
                    </a>
                  </li>
                  <li>
                    <a
                      href="#universe"
                      onClick={(e) => handleGlideScroll(e, 'universe')}
                      className="hover:text-white transition-colors"
                    >
                      Laundry
                    </a>
                  </li>
                  <li>
                    <a
                      href="#universe"
                      onClick={(e) => handleGlideScroll(e, 'universe')}
                      className="hover:text-white transition-colors"
                    >
                      Fine Fragrance
                    </a>
                  </li>
                  <li>
                    <a
                      href="#universe"
                      onClick={(e) => handleGlideScroll(e, 'universe')}
                      className="hover:text-white transition-colors"
                    >
                      Household
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <h4 className="text-[11px] uppercase tracking-[0.16em] text-white/45 font-medium">
                  Company
                </h4>
                <ul className="space-y-2.5 text-white/80">
                  <li>
                    <a
                      href="#dive-deeper"
                      onClick={(e) => handleGlideScroll(e, 'dive-deeper')}
                      className="hover:text-white transition-colors"
                    >
                      Standar FEFO
                    </a>
                  </li>
                  <li>
                    <a
                      href="#partner"
                      onClick={(e) => handleGlideScroll(e, 'partner')}
                      className="hover:text-white transition-colors"
                    >
                      Gudang Semarang
                    </a>
                  </li>
                  <li>
                    <a
                      href="#collection"
                      onClick={(e) => handleGlideScroll(e, 'collection')}
                      className="hover:text-white transition-colors"
                    >
                      Katalog B2B
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Button (Bottom-Right) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp CS"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-neutral-800 text-white text-xs tracking-wider uppercase px-4 py-3 rounded-lg shadow-lg border border-white/15 transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">CS WhatsApp</span>
      </a>
    </div>
  );
}
