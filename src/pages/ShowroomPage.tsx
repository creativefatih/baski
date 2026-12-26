import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Coffee,
  Cog,
  Cpu,
  ExternalLink,
  Factory,
  FolderKanban,
  Gift,
  GraduationCap,
  Heart,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Milk,
  Mountain,
  Package,
  Printer,
  Puzzle,
  QrCode,
  RotateCcw,
  RotateCw,
  Shield,
  Shirt,
  ShoppingCart,
  Store,
  Wand2,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CATEGORIES,
  HERO_SLIDES,
  IMAGES,
  ORDER_STAGES,
  PRODUCTION_LINES,
  PROJECTS,
  QUICK_CALC_OPTIONS,
  STUDIO_PRODUCTS,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

const CategoryIcon: React.FC<{ icon: string; className?: string }> = ({ icon, className = 'w-5 h-5' }) => {
  switch (icon) {
    case 'gift':
      return <Gift className={className} />;
    case 'shirt':
      return <Shirt className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'box':
      return <Package className={className} />;
    case 'cpu':
      return <Cog className={className} />;
    case 'printer':
      return <Printer className={className} />;
    case 'school':
      return <GraduationCap className={className} />;
    case 'mountain':
      return <Mountain className={className} />;
    default:
      return <Gift className={className} />;
  }
};

const LineIcon: React.FC<{ icon: string; className?: string }> = ({ icon, className = 'w-6 h-6' }) => {
  switch (icon) {
    case 'coffee':
      return <Coffee className={className} />;
    case 'printer':
      return <Printer className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'cog':
      return <Cog className={className} />;
    case 'qr':
      return <QrCode className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'image':
      return <ImageIcon className={className} />;
    case 'shirt':
      return <Shirt className={className} />;
    default:
      return <Layers className={className} />;
  }
};

const StudioProdIcon: React.FC<{ icon: string; className?: string }> = ({ icon, className = 'w-4 h-4' }) => {
  switch (icon) {
    case 'coffee':
      return <Coffee className={className} />;
    case 'shirt':
      return <Shirt className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'key':
      return <KeyRound className={className} />;
    case 'puzzle':
      return <Puzzle className={className} />;
    case 'bottle':
      return <Milk className={className} />;
    default:
      return <Coffee className={className} />;
  }
};

const BADGE_ICONS = [
  { id: 'award', label: 'Rozet İkonu', Icon: Award },
  { id: 'mountain', label: 'Karadeniz İkonu', Icon: Mountain },
  { id: 'zap', label: 'Enerji İkonu', Icon: Zap },
  { id: 'heart', label: 'Kalp İkonu', Icon: Heart },
  { id: 'verified', label: 'Onay İkonu', Icon: BadgeCheck },
];

const SWATCH_COLORS = [
  { color: '#1C1C21', label: 'Obsidyen', isLight: false, swatchClass: 'bg-dark-surface-container-high' },
  { color: '#F97316', label: 'Endüstriyel Turuncu', isLight: false, swatchClass: 'bg-primary' },
  { color: '#27272A', label: 'Titanyum Gri', isLight: false, swatchClass: 'bg-dark-outline-variant' },
  { color: '#F4F4F5', label: 'Beyaz', isLight: true, swatchClass: 'bg-light-surface border border-dark-outline-variant' },
];

export const ShowroomPage: React.FC = () => {
  const { navigate, addToCart, favorites, toggleFavorite, orders } = useApp();

  // Hero slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  useEffect(() => {
    if (sliderPaused) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [sliderPaused]);

  // Quick calculator state
  const [calcOptionIdx, setCalcOptionIdx] = useState(0);
  const [calcWidth, setCalcWidth] = useState(120);
  const [calcHeight, setCalcHeight] = useState(80);
  const [calcQty, setCalcQty] = useState(5);
  const [calcLam, setCalcLam] = useState(true);

  const selectedCalcOpt = QUICK_CALC_OPTIONS[calcOptionIdx] || QUICK_CALC_OPTIONS[0];
  const calcArea = (Math.max(10, calcWidth) * Math.max(10, calcHeight) * Math.max(1, calcQty)) / 10000;
  const calcTotal = Math.round(calcArea * (selectedCalcOpt.rate + (calcLam ? 85 : 0)));

  // Mini 3D Studio state
  const [activeProd, setActiveProd] = useState(STUDIO_PRODUCTS[0]);
  const [studioColor, setStudioColor] = useState(SWATCH_COLORS[0]);
  const [studioTech, setStudioTech] = useState('UV Kabartma');
  const [studioBadgeIcon, setStudioBadgeIcon] = useState('award');
  const [studioFont, setStudioFont] = useState<'font-headline' | 'font-body' | 'font-mono'>('font-headline');
  const [studioSize, setStudioSize] = useState<'text-label-sm' | 'text-label-lg' | 'text-title-md'>('text-label-lg');
  const [studioText, setStudioText] = useState('TRABZON 61');
  const [studioQty, setStudioQty] = useState(1);
  const [studioAngleY, setStudioAngleY] = useState(0);
  const [studioZoom, setStudioZoom] = useState(1);
  const [overlayPos, setOverlayPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ dragging: boolean; startX: number; startY: number }>({
    dragging: false,
    startX: 0,
    startY: 0,
  });

  // Project filter state
  const [projectFilter, setProjectFilter] = useState<'all' | 'tabela' | 'okul' | 'promosyon' | 'hediyelik'>('all');
  const visibleProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  // Order tracking state
  const [trackInput, setTrackInput] = useState('#YDB-1048');
  const [activeOrderKey, setActiveOrderKey] = useState('#YDB-1048');
  const [trackNotFound, setTrackNotFound] = useState(false);

  const activeOrder = orders[activeOrderKey] || orders['#YDB-1048'];

  const handleTrackSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const raw = trackInput.trim().toUpperCase();
    const normalized = raw.startsWith('#') ? raw : `#${raw}`;
    if (orders[normalized]) {
      setActiveOrderKey(normalized);
      setTrackNotFound(false);
    } else {
      setTrackNotFound(true);
    }
  };

  // Tilt effect helpers
  const handleTiltMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  const ActiveEmblemIcon =
    BADGE_ICONS.find((b) => b.id === studioBadgeIcon)?.Icon || Award;

  return (
    <main className="flex-1">
      {/* B. HERO SECTION (AUTO-PLAYING PRINT CENTER SLIDER) */}
      <section
        id="hero"
        onMouseEnter={() => setSliderPaused(true)}
        onMouseLeave={() => setSliderPaused(false)}
        className="relative overflow-hidden bg-dark-surface border-b border-dark-outline-variant min-h-[540px] md:min-h-[620px] flex items-center"
      >
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => (
            <SafeImage
              key={slide.badge}
              src={slide.src}
              alt={slide.alt}
              className={`hero-slide absolute inset-0 w-full h-full object-cover object-center brightness-105 contrast-105 ${
                idx === currentSlide ? 'is-active' : ''
              }`}
            />
          ))}
        </div>

        {/* Subtle scrim so creative hero visuals stay cleanly visible at 75% while text pops */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark-surface/30 via-transparent to-dark-surface/65" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,11,0.38)_0%,transparent_70%)]" />

        {/* Prev / Next Controls */}
        <button
          type="button"
          aria-label="Önceki Slayt"
          onClick={() =>
            setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          className="hidden md:inline-flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-dark-surface-container/65 backdrop-blur-xl border border-dark-on-surface/15 text-dark-on-surface hover:border-primary hover:bg-primary hover:text-on-primary items-center justify-center transition-all shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          aria-label="Sonraki Slayt"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          className="hidden md:inline-flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-dark-surface-container/65 backdrop-blur-xl border border-dark-on-surface/15 text-dark-on-surface hover:border-primary hover:bg-primary hover:text-on-primary items-center justify-center transition-all shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-dark-surface/75 backdrop-blur-xl border border-dark-on-surface/15 shadow-lg">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-label-sm text-dark-on-surface">
              {HERO_SLIDES[currentSlide].badge}
            </span>
          </div>

          <h1
            key={`headline-${currentSlide}`}
            className="font-headline text-display-lg-mobile md:text-display-lg text-dark-on-surface max-w-4xl text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] transition-opacity duration-500"
          >
            {HERO_SLIDES[currentSlide].headline}
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface/95 max-w-2xl text-pretty drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            {HERO_SLIDES[currentSlide].subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('studio')}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-on-primary font-body text-label-lg hover:bg-industrial-orange-hover active:scale-95 transition-all duration-150 shadow-xl shadow-primary/30 cursor-pointer"
            >
              <Wand2 className="w-5 h-5" />
              <span>Kendin Tasarla Stüdyosu</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('machines')}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-dark-surface-container/75 backdrop-blur-xl border border-dark-on-surface/20 text-dark-on-surface font-body text-label-lg hover:border-primary transition-colors duration-150 shadow-lg cursor-pointer"
            >
              <Cog className="w-5 h-5" />
              <span>Üretim Parkurumuzu Keşfet</span>
            </button>
          </div>

          {/* Slider Dots Pill */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-dark-surface/70 backdrop-blur-xl border border-dark-on-surface/15 mt-1"
            role="tablist"
            aria-label="Slider Kontrolleri"
          >
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.badge}
                type="button"
                aria-label={`Slayt ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? 'w-8 bg-primary'
                    : 'w-2.5 bg-dark-outline-variant hover:bg-primary/60'
                }`}
              />
            ))}
          </div>

          {/* 4-Column Trust Strip */}
          <div className="w-full mt-4 pt-8 border-t border-dark-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {[
              {
                label: '8+ Endüstriyel Makine Parkuru',
                icon: <Cpu className="w-5 h-5 text-primary shrink-0 card-icon-gear" />,
                image: IMAGES.heroRealFlatbed,
                targetPage: 'machines' as const,
              },
              {
                label: 'Kendi Bünyemizde Üretim',
                icon: <Factory className="w-5 h-5 text-primary shrink-0 card-icon-motion" />,
                image: IMAGES.heroRealUvPress,
                targetPage: 'corporate' as const,
              },
              {
                label: 'Bireysel & Kurumsal B2B',
                icon: <Building2 className="w-5 h-5 text-primary shrink-0 card-icon-motion" />,
                image: IMAGES.heroRealLaser,
                targetPage: 'b2b-bayilik' as const,
              },
              {
                label: 'Aynı Gün Hızlı Teklif',
                icon: <Zap className="w-5 h-5 text-primary shrink-0 card-icon-motion" />,
                image: IMAGES.parkurBackdrop,
                targetPage: 'calculator' as const,
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.targetPage)}
                className="showcase-card group relative overflow-hidden rounded-xl bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant hover:border-primary/80 p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <SafeImage
                  src={item.image}
                  alt={item.label}
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-45 group-hover:scale-110 transition-all duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/50 group-hover:from-black/70 group-hover:to-black/40 transition-colors duration-300" />
                <span className="relative z-10 flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-dark-surface/80 border border-primary/35 flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-label-lg text-dark-on-surface">{item.label}</span>
                </span>
                <ArrowRight className="relative z-10 w-4 h-4 text-primary shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* C. PRODUCT CATEGORIES */}
      <section
        id="kategoriler"
        className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant py-16 md:py-20"
      >
        {/* Topic-relevant faded section backdrop */}
        <SafeImage
          src={IMAGES.categoriesBackdrop}
          alt="Dijital baskı ve üretim materyalleri arkaplanı"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-35 dark:opacity-45"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-light-surface/75 via-light-surface/55 to-light-surface/80 dark:from-dark-surface/75 dark:via-dark-surface/50 dark:to-dark-surface/80" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-mono-md text-primary">8 ANA ÜRETİM KATEGORİSİ</span>
              <h2 className="mt-1 font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Ürün ve Üretim Kategorileri
              </h2>
              <p className="mt-2 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
                Tekil kişiye özel tasarımlardan kurumsal promosyon ve dış mekan tabela projelerine
                kadar sade ve hızlı çözüm.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('home', 'hesaplayici')}
              className="group inline-flex items-center gap-1.5 text-label-lg text-primary hover:text-industrial-orange-hover shrink-0 cursor-pointer"
            >
              <span>Özel Ölçü Hesapla</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {CATEGORIES.map((cat, idx) => {
              const isFav = favorites.includes(cat.id);
              const isGear = cat.icon === 'cpu';
              return (
                <div
                  key={cat.id}
                  onClick={() => navigate(cat.targetPage, cat.targetAnchor)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(cat.targetPage, cat.targetAnchor);
                    }
                  }}
                  className="showcase-card group relative min-h-[260px] rounded-2xl overflow-hidden bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-primary cursor-pointer text-left"
                >
                  {/* Faded card background image */}
                  <SafeImage
                    src={cat.image}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-65 group-hover:scale-110 transition-all duration-500"
                  />
                  {/* Soft dark card gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25 group-hover:from-black/80 group-hover:via-black/35 group-hover:to-black/15 transition-colors duration-300" />

                  {cat.featured && (
                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary text-on-primary text-label-sm font-bold shadow-md">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        Trabzon Özel
                      </span>
                    </div>
                  )}

                  <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(cat.id);
                      }}
                      className={`w-9 h-9 rounded-xl backdrop-blur-md border flex items-center justify-center transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-primary border-primary text-on-primary'
                          : 'bg-dark-surface/75 border-dark-outline-variant text-dark-on-surface hover:border-primary hover:text-primary'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                    <span className="w-10 h-10 rounded-xl bg-dark-surface/80 backdrop-blur-md border border-primary/40 text-primary group-hover:bg-primary group-hover:text-on-primary flex items-center justify-center transition-colors duration-300 shadow-lg">
                      <CategoryIcon
                        icon={cat.icon}
                        className={`w-5 h-5 ${isGear ? 'card-icon-gear' : 'card-icon-motion'}`}
                      />
                    </span>
                  </div>

                  <div
                    className="relative z-10 h-full p-5 flex flex-col justify-end gap-1.5"
                    style={{ animationDelay: `${idx * 120}ms` }}
                  >
                    <h3 className="font-headline text-title-md text-dark-on-surface drop-shadow-sm">
                      {cat.title}
                    </h3>
                    <p className="text-body-sm text-zinc-200/90">{cat.subtitle}</p>
                    <span className="inline-flex items-center gap-1 text-label-sm text-primary pt-1 font-semibold">
                      <span>İncele</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. PRODUCTION LINES (8-CARD SHOWCASE GRID) */}
      <section
        id="parkur"
        className="relative overflow-hidden bg-light-surface-container-low dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant py-16 md:py-20"
      >
        {/* Topic-relevant faded section backdrop */}
        <SafeImage
          src={IMAGES.parkurBackdrop}
          alt="Endüstriyel dijital baskı ve üretim parkuru arkaplanı"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-30 dark:opacity-45"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-light-surface-container-low/78 via-light-surface-container-low/58 to-light-surface-container-low/80 dark:from-dark-surface-container-low/75 dark:via-dark-surface-container-low/52 dark:to-dark-surface-container-low/78" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-10">
            <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-mono-md text-primary">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                8 AKTİF ÜRETİM HATTI
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Üretim Parkurumuz
              </h2>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Fason aracılar olmadan, doğrudan kendi tesisimizdeki 8 endüstriyel hat üzerinden
                kesintisiz üretim.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {PRODUCTION_LINES.map((line, idx) => {
                const isGear = line.icon === 'cog';
                return (
                  <article
                    key={line.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(line.targetPage)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(line.targetPage);
                      }
                    }}
                    className="showcase-card group relative overflow-hidden h-full rounded-2xl bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col justify-between gap-4 hover:border-primary cursor-pointer text-left"
                  >
                    {/* Faded card background photo */}
                    <SafeImage
                      src={line.image}
                      alt={line.title}
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 group-hover:scale-110 transition-all duration-500"
                    />
                    {/* Soft dark card gradient */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/45 group-hover:from-black/82 group-hover:via-black/50 group-hover:to-black/32 transition-colors duration-300" />
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                    <div className="relative z-10 flex flex-col gap-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-12 h-12 rounded-xl bg-dark-surface/80 backdrop-blur-md border border-primary/40 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300 shadow-lg">
                          <LineIcon
                            icon={line.icon}
                            className={`w-6 h-6 ${isGear ? 'card-icon-gear' : 'card-icon-motion'}`}
                          />
                        </div>
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-surface/80 border border-success/40 text-success text-label-sm font-medium"
                          style={{ animationDelay: `${idx * 100}ms` }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                          Aktif Hat
                        </span>
                      </div>
                      <h3 className="font-headline text-title-lg text-dark-on-surface drop-shadow-sm">
                        {line.title}
                      </h3>
                      <p className="text-body-sm text-zinc-200/90">{line.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {line.materials.map((mat) => (
                          <span
                            key={mat}
                            className="px-2 py-0.5 rounded-sm bg-dark-surface/80 border border-dark-outline-variant text-label-sm text-zinc-100"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(line.targetPage);
                      }}
                      className="relative z-10 pt-3 border-t border-white/15 inline-flex items-center justify-between text-label-lg text-primary hover:text-industrial-orange-hover cursor-pointer"
                    >
                      <span>Teknik Detay &amp; İlgili Ürünler</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. QUICK SMART PRICE CALCULATOR */}
      <section id="hesaplayici" className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 pt-16 pb-8">
        <div className="relative overflow-hidden rounded-2xl bg-dark-surface-container border border-dark-outline-variant shadow-[0_14px_34px_rgba(0,0,0,0.34)] p-6 md:p-8 flex flex-col gap-6">
          <SafeImage
            src={IMAGES.heroRealUvPress}
            alt=""
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-dark-surface/92 via-dark-surface-container/90 to-dark-surface/95" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-outline-variant pb-5">
            <div>
              <span className="font-mono text-mono-md text-primary">ANLIK TEKLİF MOTORU</span>
              <h2 className="mt-1 font-headline text-headline-md text-dark-on-surface">
                Akıllı Fiyat Hesaplayıcı
              </h2>
              <p className="mt-1 text-body-sm text-zinc-200/85">
                Baskı tekniği, ölçü ve adedi seçin; toplam m² ve tahmini üretim maliyetini anında
                görün.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('calculator')}
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary/15 border border-primary/35 text-primary font-mono text-label-sm shrink-0 hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4 card-icon-motion" />
              <span>7/24 OTOMATİK FİYATLANDIRMA</span>
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="sm:col-span-3 flex flex-col gap-1.5">
                <span className="text-label-sm text-zinc-200/85">Baskı Türü</span>
                <select
                  value={calcOptionIdx}
                  onChange={(e) => setCalcOptionIdx(Number(e.target.value))}
                  className="w-full rounded-xl bg-dark-surface border border-dark-outline-variant px-4 py-3 text-body-md text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {QUICK_CALC_OPTIONS.map((opt, idx) => (
                    <option key={opt.name} value={idx}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm text-zinc-200/85">Genişlik (cm)</span>
                <input
                  type="number"
                  min={10}
                  max={500}
                  value={calcWidth}
                  onChange={(e) => setCalcWidth(Number(e.target.value) || 10)}
                  className="w-full rounded-xl bg-dark-surface border border-dark-outline-variant px-4 py-3 text-body-md tabular-nums text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm text-zinc-200/85">Yükseklik (cm)</span>
                <input
                  type="number"
                  min={10}
                  max={500}
                  value={calcHeight}
                  onChange={(e) => setCalcHeight(Number(e.target.value) || 10)}
                  className="w-full rounded-xl bg-dark-surface border border-dark-outline-variant px-4 py-3 text-body-md tabular-nums text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm text-zinc-200/85">Adet</span>
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={calcQty}
                  onChange={(e) => setCalcQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-xl bg-dark-surface border border-dark-outline-variant px-4 py-3 text-body-md tabular-nums text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="showcase-card group sm:col-span-3 relative overflow-hidden flex items-center justify-between rounded-xl bg-dark-surface-container border border-dark-outline-variant hover:border-primary px-4 py-3.5 cursor-pointer">
                <SafeImage
                  src={IMAGES.catDigital}
                  alt=""
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/60" />
                <div className="relative z-10 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-dark-surface/85 border border-primary/35 flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4 text-primary card-icon-motion" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-label-lg text-dark-on-surface">
                      Laminasyon Koruma Katmanı
                    </span>
                    <span className="text-body-sm text-zinc-200/85">
                      +85 ₺/m² UV ve çizilme koruması
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={calcLam}
                  onChange={(e) => setCalcLam(e.target.checked)}
                  className="relative z-10 w-5 h-5 rounded-sm accent-primary cursor-pointer"
                />
              </label>
            </div>

            <div className="showcase-card group relative overflow-hidden lg:col-span-4 rounded-xl bg-dark-surface border border-dark-outline-variant hover:border-primary p-6 flex flex-col justify-between gap-6">
              <SafeImage
                src={IMAGES.heroRealFlatbed}
                alt=""
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-110 transition-all duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/78 to-black/68" />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/15">
                  <span className="text-label-sm text-zinc-300">Toplam Üretim Alanı</span>
                  <strong className="font-mono text-title-md text-dark-on-surface tabular-nums">
                    {calcArea.toFixed(2)} m²
                  </strong>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-label-sm text-zinc-300">Tahmini Üretim Tutarı</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-headline text-headline-lg text-primary tabular-nums">
                      {calcTotal.toLocaleString('tr-TR')} ₺
                    </span>
                    <span className="text-body-sm text-zinc-300">KDV Hariç</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(
                    selectedCalcOpt.name,
                    `${calcWidth}x${calcHeight} cm • ${calcQty} Adet${calcLam ? ' • Laminasyonlu' : ''}`,
                    calcTotal
                  )
                }
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-on-primary font-body text-label-lg hover:bg-industrial-orange-hover active:scale-95 transition-all duration-150 shadow-md shadow-primary/20 cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5 card-icon-motion" />
                <span>Hesaplamayı Sepete Ekle</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* E2. EMBEDDED 3D STUDIO */}
      <section
        id="studyo"
        className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 pt-4 pb-16 md:pb-20"
      >
        <div className="relative overflow-hidden rounded-2xl bg-dark-surface-container border border-dark-outline-variant shadow-[0_14px_34px_rgba(0,0,0,0.34)] p-6 md:p-8 flex flex-col gap-6">
          <SafeImage
            src={IMAGES.categoriesBackdrop}
            alt=""
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-dark-surface/90 via-dark-surface-container/88 to-dark-surface/95" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-dark-outline-variant pb-5">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-headline text-headline-md text-dark-on-surface">
                  Kendin Tasarla Stüdyosu
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/20 text-primary font-mono text-label-sm">
                  3D CANLI
                </span>
              </div>
              <p className="text-body-sm text-zinc-200/85 mt-1">
                Kupa, Tişört, Plaket, Anahtarlık, Puzzle veya Termos seçin; renk, yazı tipi, baskı
                tekniği ve 3D açıyı anlık özelleştirin.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {STUDIO_PRODUCTS.map((prod) => {
                const active = activeProd.id === prod.id;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setActiveProd(prod)}
                    className={`group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-label-sm font-medium transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                      active
                        ? 'bg-primary text-on-primary shadow-md'
                        : 'bg-dark-surface/85 border border-dark-outline-variant text-dark-on-surface hover:border-primary'
                    }`}
                  >
                    <StudioProdIcon
                      icon={prod.icon}
                      className="w-4 h-4 card-icon-motion"
                    />
                    <span>{prod.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Stage */}
            <div className="lg:col-span-7 relative min-h-[360px] rounded-xl bg-dark-surface border border-dark-outline-variant overflow-hidden flex items-center justify-center p-6 select-none">
              <div className="absolute inset-0 b2b-grid-bg opacity-60" />

              <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant font-mono text-label-sm text-dark-on-surface">
                    {activeProd.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-surface-container/90 backdrop-blur-md border border-primary/40 font-mono text-label-sm text-primary">
                    {studioTech}
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant rounded-xl p-1">
                  <button
                    type="button"
                    aria-label="Sola Döndür"
                    onClick={() => setStudioAngleY((a) => a - 15)}
                    className="w-8 h-8 rounded-lg hover:bg-dark-surface-container-high text-dark-on-surface flex items-center justify-center cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Yakınlaştır"
                    onClick={() => setStudioZoom((z) => (z === 1 ? 1.15 : 1))}
                    className="px-2.5 h-8 rounded-lg hover:bg-dark-surface-container-high font-mono text-label-sm text-dark-on-surface cursor-pointer"
                  >
                    {studioZoom === 1 ? '100%' : '115%'}
                  </button>
                  <button
                    type="button"
                    aria-label="Sağa Döndür"
                    onClick={() => setStudioAngleY((a) => a + 15)}
                    className="w-8 h-8 rounded-lg hover:bg-dark-surface-container-high text-dark-on-surface flex items-center justify-center cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Sıfırla"
                    onClick={() => {
                      setStudioAngleY(0);
                      setStudioZoom(1);
                      setOverlayPos({ x: 0, y: 0 });
                    }}
                    className="w-8 h-8 rounded-lg hover:bg-dark-surface-container-high text-primary flex items-center justify-center cursor-pointer font-mono text-xs"
                  >
                    0°
                  </button>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: studioColor.color,
                  transform: `perspective(900px) rotateY(${studioAngleY}deg) scale(${studioZoom})`,
                }}
                className="relative w-60 h-60 rounded-2xl border border-dark-outline-variant flex items-center justify-center shadow-2xl transition-all duration-300"
              >
                <StudioProdIcon
                  icon={activeProd.icon}
                  className={`w-36 h-36 transition-colors duration-300 ${
                    studioColor.isLight ? 'text-zinc-900/20' : 'text-white/20'
                  }`}
                />
                <div
                  onPointerDown={(e) => {
                    dragRef.current = {
                      dragging: true,
                      startX: e.clientX - overlayPos.x,
                      startY: e.clientY - overlayPos.y,
                    };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!dragRef.current.dragging) return;
                    const nx = Math.max(-55, Math.min(55, e.clientX - dragRef.current.startX));
                    const ny = Math.max(-55, Math.min(55, e.clientY - dragRef.current.startY));
                    setOverlayPos({ x: nx, y: ny });
                  }}
                  onPointerUp={() => {
                    dragRef.current.dragging = false;
                  }}
                  onPointerCancel={() => {
                    dragRef.current.dragging = false;
                  }}
                  style={{ transform: `translate(${overlayPos.x}px, ${overlayPos.y}px)` }}
                  className="absolute cursor-grab active:cursor-grabbing px-4 py-2.5 rounded-xl border border-dashed border-primary/85 bg-dark-surface/75 backdrop-blur-sm flex flex-col items-center gap-0.5 shadow-lg touch-none"
                >
                  <ActiveEmblemIcon className="w-6 h-6 text-primary" />
                  <span className={`${studioFont} ${studioSize} text-dark-on-surface tracking-tight`}>
                    {studioText || 'TASARIM'}
                  </span>
                </div>
              </div>

              <span className="absolute bottom-3 left-3 font-mono text-label-sm text-dark-on-surface-variant">
                Sürükle &amp; Bırak • 3D Önizleme
              </span>
              <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-dark-surface-container/90 border border-dark-outline-variant font-mono text-label-sm text-primary tabular-nums">
                {activeProd.price} ₺ / adet
              </span>
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                {/* Color Swatches */}
                <div className="showcase-card flex items-center justify-between gap-2 rounded-xl bg-dark-surface/90 border border-dark-outline-variant hover:border-primary px-4 py-3">
                  <span className="text-label-lg text-dark-on-surface">Ürün Zemin Rengi</span>
                  <div className="flex items-center gap-2">
                    {SWATCH_COLORS.map((swatch) => {
                      const active = studioColor.color === swatch.color;
                      return (
                        <button
                          key={swatch.color}
                          type="button"
                          aria-label={swatch.label}
                          onClick={() => setStudioColor(swatch)}
                          className={`w-7 h-7 rounded-full cursor-pointer transition-all ${swatch.swatchClass} ${
                            active ? 'ring-2 ring-primary ring-offset-2 ring-offset-dark-surface' : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Tech & Emblem Icon */}
                <div className="showcase-card flex items-center justify-between gap-2 rounded-xl bg-dark-surface/90 border border-dark-outline-variant hover:border-primary px-4 py-3">
                  <select
                    aria-label="Baskı tekniği"
                    value={studioTech}
                    onChange={(e) => setStudioTech(e.target.value)}
                    className="bg-dark-surface border-0 p-0 text-label-lg font-medium text-dark-on-surface focus:outline-none focus:ring-0 cursor-pointer"
                  >
                    <option value="UV Kabartma">UV Kabartma</option>
                    <option value="Lazer Kazıma">Lazer Kazıma</option>
                    <option value="DTF Transfer">DTF Transfer</option>
                    <option value="Süblimasyon">Süblimasyon</option>
                  </select>
                  <div className="flex items-center gap-1">
                    {BADGE_ICONS.map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        aria-label={label}
                        onClick={() => setStudioBadgeIcon(id)}
                        className={`group w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                          studioBadgeIcon === id
                            ? 'bg-primary/20 text-primary'
                            : 'hover:bg-primary/15 text-zinc-300'
                        }`}
                      >
                        <Icon className="w-4 h-4 card-icon-motion" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font & Size */}
                <div className="showcase-card flex items-center justify-between gap-2 rounded-xl bg-dark-surface/90 border border-dark-outline-variant hover:border-primary px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { id: 'font-headline', label: 'Modern' },
                        { id: 'font-body', label: 'Klasik' },
                        { id: 'font-mono', label: 'Mono' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setStudioFont(f.id)}
                        className={`px-2.5 py-1 rounded-lg text-label-sm font-medium cursor-pointer transition-colors ${
                          studioFont === f.id
                            ? 'bg-primary text-on-primary'
                            : 'bg-dark-surface-container-high text-dark-on-surface hover:bg-primary/20'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: 'text-label-sm', label: 'S' },
                        { id: 'text-label-lg', label: 'M' },
                        { id: 'text-title-md', label: 'L' },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStudioSize(s.id)}
                        className={`w-7 h-7 rounded-lg text-label-sm font-bold cursor-pointer transition-colors ${
                          studioSize === s.id
                            ? 'bg-primary text-on-primary'
                            : 'bg-dark-surface-container-high text-dark-on-surface hover:bg-primary/20'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text & Qty */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="sm:col-span-2 flex flex-col gap-1.5">
                    <span className="text-label-sm text-zinc-200/85">Özel Baskı Metni</span>
                    <input
                      type="text"
                      maxLength={20}
                      value={studioText}
                      onChange={(e) => setStudioText(e.target.value)}
                      className="w-full rounded-xl bg-dark-surface border border-dark-outline-variant px-4 py-3 text-body-md text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-sm text-zinc-200/85">Adet</span>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={studioQty}
                      onChange={(e) =>
                        setStudioQty(Math.max(1, Math.min(500, Number(e.target.value) || 1)))
                      }
                      className="w-full rounded-xl bg-dark-surface border border-dark-outline-variant px-4 py-3 text-body-md tabular-nums text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(
                      `${activeProd.label} (${studioText || 'Özel'})`,
                      `${studioQty} Adet • ${studioTech}`,
                      activeProd.price * studioQty
                    )
                  }
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-on-primary font-body text-label-lg hover:bg-industrial-orange-hover active:scale-95 transition-all duration-150 shadow-md shadow-primary/20 cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>
                    Sepete Ekle ({(activeProd.price * studioQty).toLocaleString('tr-TR')} ₺)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('studio')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-label-lg hover:border-primary transition-colors shrink-0 cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4 text-primary" />
                  <span>Tam Stüdyo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. CORPORATE B2B INFRASTRUCTURE */}
      <section
        id="kurumsal"
        className="relative overflow-hidden bg-dark-surface-container b2b-grid-bg border-y border-dark-outline-variant py-16 md:py-20"
      >
        <SafeImage
          src={IMAGES.parkurBackdrop}
          alt="Kurumsal baskı üretim altyapısı"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-20"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark-surface-container/85 via-dark-surface-container/75 to-dark-surface-container/90" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <span className="font-mono text-mono-md text-primary">KURUMSAL B2B ALTYAPISI</span>
              <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Markalar ve Bayiler İçin Ölçeklenebilir Üretim
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  title: 'Bayilik Sistemi',
                  desc: 'Reklam ajansları ve bölgesel bayiler için özel birim fiyatlar ve öncelikli hat.',
                  icon: <Store className="w-6 h-6 text-primary card-icon-motion" />,
                  image: IMAGES.catSignage,
                  targetPage: 'b2b-bayilik' as const,
                },
                {
                  title: 'Toplu Sipariş',
                  desc: "100'den 50.000 adede kadar kademeli maliyet avantajı ve paletli sevkiyat.",
                  icon: <Package className="w-6 h-6 text-primary card-icon-motion" />,
                  image: IMAGES.catPromo,
                  targetPage: 'b2b-toplu-siparis' as const,
                },
                {
                  title: 'Logo Kütüphanesi',
                  desc: 'Kurumsal renk kodlarınız ve vektörel logolarınız tek tıkla tekrar baskıya hazır.',
                  icon: <FolderKanban className="w-6 h-6 text-primary card-icon-motion" />,
                  image: IMAGES.catDigital,
                  targetPage: 'b2b-logo-kutuphanesi' as const,
                },
                {
                  title: 'Baskı Öncesi Dijital Onay',
                  desc: 'Üretim başlamadan önce 3D mockup ve teknik ölçü onayı ile sıfır hata garantisi.',
                  icon: <ClipboardCheck className="w-6 h-6 text-primary card-icon-motion" />,
                  image: IMAGES.heroRealFlatbed,
                  targetPage: 'b2b-dijital-onay' as const,
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => navigate(card.targetPage)}
                  className="showcase-card group relative overflow-hidden rounded-2xl bg-dark-surface border border-dark-outline-variant hover:border-primary p-6 flex flex-col justify-between gap-3 text-left cursor-pointer"
                >
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-45 group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-black/55 group-hover:from-black/75 group-hover:to-black/45 transition-colors duration-300" />
                  <div className="relative z-10 flex flex-col gap-3">
                    <span className="w-12 h-12 rounded-xl bg-dark-surface/85 backdrop-blur-md border border-primary/35 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                      {card.icon}
                    </span>
                    <h3 className="font-headline text-title-lg text-dark-on-surface">
                      {card.title}
                    </h3>
                    <p className="text-body-sm text-zinc-200/90">{card.desc}</p>
                  </div>
                  <span className="relative z-10 pt-2 inline-flex items-center gap-1.5 text-label-sm text-primary font-semibold">
                    <span>Detaylı İncele</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETED PROJECTS */}
      <section
        id="projeler"
        className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Tamamlanan Projelerimiz
            </h2>
            <p className="mt-2 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Gerçek üretim hatlarımızdan çıkan kurumsal cephe, okul ve promosyon uygulamaları.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'tabela', label: 'Tabela' },
                { id: 'okul', label: 'Okul Giydirme' },
                { id: 'promosyon', label: 'Promosyon' },
                { id: 'hediyelik', label: 'Hediyelik' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setProjectFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-label-lg transition-colors cursor-pointer ${
                  projectFilter === f.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-primary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => navigate(project.targetPage)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(project.targetPage);
                }
              }}
              className="showcase-card group relative rounded-2xl overflow-hidden bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-primary grid grid-cols-1 sm:grid-cols-12 cursor-pointer text-left"
            >
              <div className="relative sm:col-span-5 h-48 sm:h-auto overflow-hidden">
                <SafeImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-surface/85 backdrop-blur-md border border-primary/35 text-primary text-label-sm font-mono">
                  <BadgeCheck className="w-3.5 h-3.5 card-icon-motion" />
                  {project.badge}
                </span>
              </div>
              <div className="relative sm:col-span-7 p-5 flex flex-col gap-3 justify-between overflow-hidden">
                <SafeImage
                  src={project.image}
                  alt=""
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-110 transition-all duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/90 via-black/80 to-black/70" />
                <div className="relative z-10">
                  <h3 className="font-headline text-title-md text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-body-sm text-zinc-200/90">{project.description}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(project.targetPage);
                  }}
                  className="relative z-10 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-dark-surface/85 border border-primary/40 text-dark-on-surface hover:bg-primary hover:text-on-primary text-label-lg transition-colors duration-150 cursor-pointer"
                >
                  <span>Proje Detayını İncele</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* G. LIVE ORDER TRACKING WIDGET */}
      <section id="takip" className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-dark-surface-container border border-dark-outline-variant shadow-[0_14px_34px_rgba(0,0,0,0.34)] p-6 md:p-8 flex flex-col gap-6">
          <SafeImage
            src={IMAGES.parkurBackdrop}
            alt=""
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-dark-surface/92 via-dark-surface-container/88 to-dark-surface/95" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-dark-outline-variant pb-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-headline text-headline-md text-dark-on-surface">
                  Canlı Sipariş Takip
                </h2>
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-mono text-mono-md">
                  {activeOrder.code}
                </span>
              </div>
              <p className="text-body-sm text-zinc-200/85">
                {activeOrder.title} — {activeOrder.estimate}
              </p>
              {trackNotFound && (
                <p className="text-body-sm text-warning">
                  Sipariş kodu bulunamadı. Örnek kodlar: #YDB-1048, #YDB-1042, #YDB-1035
                </p>
              )}
            </div>
            <form onSubmit={handleTrackSubmit} className="flex items-center gap-2 w-full lg:w-80">
              <input
                type="text"
                value={trackInput}
                onChange={(e) => {
                  setTrackInput(e.target.value);
                  setTrackNotFound(false);
                }}
                aria-label="Sipariş takip kodu"
                className="flex-1 min-w-0 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-on-primary text-label-lg hover:bg-industrial-orange-hover shrink-0 cursor-pointer"
              >
                Sorgula
              </button>
            </form>
          </div>

          <ol className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {ORDER_STAGES.map((stageLabel, idx) => {
              const stepNum = idx + 1;
              const isCompleted = stepNum < activeOrder.stage;
              const isCurrent = stepNum === activeOrder.stage;
              const stepImages = [
                IMAGES.catDigital,
                IMAGES.heroRealFlatbed,
                IMAGES.heroRealUvPress,
                IMAGES.heroRealLaser,
                IMAGES.catPromo,
                IMAGES.catSignage,
                IMAGES.parkurBackdrop,
              ];
              return (
                <li
                  key={stageLabel}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate('tracking')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('tracking');
                    }
                  }}
                  className={`showcase-card group relative overflow-hidden flex lg:flex-col items-center lg:items-start gap-3 p-3.5 rounded-xl border cursor-pointer ${
                    isCurrent
                      ? 'bg-dark-surface-container border-primary'
                      : isCompleted
                      ? 'bg-dark-surface-container border-primary/50'
                      : 'bg-dark-surface-container border-dark-outline-variant hover:border-primary/60'
                  }`}
                >
                  <SafeImage
                    src={stepImages[idx % stepImages.length]}
                    alt=""
                    className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      isCurrent
                        ? 'bg-gradient-to-br from-primary/35 via-black/70 to-black/80'
                        : 'bg-gradient-to-br from-black/80 via-black/75 to-black/85'
                    }`}
                  />
                  <span
                    className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-label-sm font-bold shrink-0 card-icon-motion ${
                      isCompleted || isCurrent
                        ? 'bg-primary text-on-primary'
                        : 'bg-dark-surface/90 border border-dark-outline-variant text-zinc-200'
                    }`}
                  >
                    {stepNum}
                  </span>
                  <span
                    className={`relative z-10 text-label-sm ${
                      isCurrent
                        ? 'text-primary font-bold'
                        : isCompleted
                        ? 'text-dark-on-surface'
                        : 'text-zinc-200/85'
                    }`}
                  >
                    {stageLabel}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </main>
  );
};
