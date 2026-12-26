import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Coffee,
  Cpu,
  Gift,
  GraduationCap,
  Heart,
  Layers,
  Mountain,
  Package,
  Printer,
  Search,
  Shirt,
  ShoppingCart,
  Store,
  Wand2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, IMAGES, PageId } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface CatalogProduct {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  price: number;
  unit: string;
  tech: string;
  image: string;
  icon: 'coffee' | 'shirt' | 'store' | 'package' | 'cpu' | 'printer' | 'school' | 'mountain' | 'award' | 'gift';
  targetPage: PageId;
  calcId?: string;
  badge?: string;
}

const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'p-magic-mug',
    category: 'hediyelik',
    title: 'Sihirli (Isıya Duyarlı) Kupa',
    subtitle: 'Sıcak sıvıyla tasarımınız ortaya çıkan 330 ml seramik kupa',
    price: 210,
    unit: 'adet',
    tech: 'Süblimasyon 360°',
    image: IMAGES.catGifts,
    icon: 'coffee',
    targetPage: 'studio',
    badge: 'Çok Satan',
  },
  {
    id: 'p-steel-thermos',
    category: 'promosyon',
    title: 'İsimli Çelik Termos (500 ml)',
    subtitle: 'Mat siyah çift duvarlı termos üzerine silinmez fiber lazer kazıma',
    price: 420,
    unit: 'adet',
    tech: 'Fiber Lazer',
    image: IMAGES.catPromo,
    icon: 'gift',
    targetPage: 'studio',
    badge: 'Kurumsal Favori',
  },
  {
    id: 'p-dtf-hoodie',
    category: 'tekstil',
    title: 'Oversize Pamuk Hoodie',
    subtitle: 'Yüksek yıkama dayanımlı esnek DTF göğüs ve sırt baskısı',
    price: 680,
    unit: 'adet',
    tech: 'DTF Transfer',
    image: IMAGES.catTextile,
    icon: 'shirt',
    targetPage: 'studio',
  },
  {
    id: 'p-dtf-tee',
    category: 'tekstil',
    title: '%100 Pamuk Baskılı Tişört',
    subtitle: 'Canlı renk, çatlama yapmayan nefes alabilir transfer baskı',
    price: 295,
    unit: 'adet',
    tech: 'Tekstil & DTF',
    image: IMAGES.catTextile,
    icon: 'shirt',
    targetPage: 'studio',
  },
  {
    id: 'p-plexiglass-sign',
    category: 'tabela',
    title: 'Işıklı Pleksi Kutu Harf Tabela',
    subtitle: 'Dış mekan IP67 LED aydınlatmalı, CNC lazer kesim cephe tabelası',
    price: 2850,
    unit: 'm²',
    tech: 'CNC Lazer + UV',
    image: IMAGES.catSignage,
    icon: 'store',
    targetPage: 'calculator',
    calcId: 'flatbed-uv',
    badge: '5 Yıl Garanti',
  },
  {
    id: 'p-vinyl-banner',
    category: 'matbaa',
    title: 'Kuşgözlü Vinil Branda & Afiş',
    subtitle: '320 cm tek parça dış mekan branda, mesh ve dev poster baskı',
    price: 380,
    unit: 'm²',
    tech: 'Rulo LED-UV',
    image: IMAGES.catSignage,
    icon: 'printer',
    targetPage: 'calculator',
    calcId: 'banner',
  },
  {
    id: 'p-walnut-plaque',
    category: 'trabzon',
    title: 'Trabzon Ceviz Ahşap Plaket',
    subtitle: 'Karadeniz motifli özel lazer kazıma & UV kabartmalı hatıra plaketi',
    price: 340,
    unit: 'adet',
    tech: 'Lazer + Flatbed UV',
    image: IMAGES.catTrabzon,
    icon: 'mountain',
    targetPage: 'studio',
    badge: 'Trabzon Özel',
  },
  {
    id: 'p-acrylic-display',
    category: 'lazer',
    title: 'Şeffaf Pleksi Stand & Masaüstü QR',
    subtitle: '0.05 mm hassasiyetli pürüzsüz kenar parlatmalı lazer kesim pleksi',
    price: 240,
    unit: 'adet',
    tech: 'CO2 CNC Lazer',
    image: IMAGES.catLaser,
    icon: 'cpu',
    targetPage: 'calculator',
    calcId: 'laser',
  },
  {
    id: 'p-graduation-set',
    category: 'okul',
    title: 'Mezuniyet Kolej Montu & Şal Seti',
    subtitle: 'Okul logolu özel nakış, DTF arma ve hatıra defteri paketi',
    price: 1250,
    unit: 'set',
    tech: 'Tekstil & Promosyon',
    image: IMAGES.catSchool,
    icon: 'school',
    targetPage: 'calculator',
    calcId: 'dtf',
  },
  {
    id: 'p-lamination-foil',
    category: 'matbaa',
    title: 'UV Laminasyonlu Folyo & Etiket',
    subtitle: 'Araç, vitrin ve zemin grafikleri için çizilmeye karşı 5 yıl korumalı',
    price: 540,
    unit: 'm²',
    tech: 'Laminasyon + UV',
    image: IMAGES.catDigital,
    icon: 'award',
    targetPage: 'calculator',
    calcId: 'roll-uv',
  },
  {
    id: 'p-corp-kit',
    category: 'promosyon',
    title: 'VIP Kurumsal Hoş Geldin Kiti',
    subtitle: 'Termos, ajanda, metal kalem ve kanvas çantadan oluşan logolu kutu',
    price: 890,
    unit: 'set',
    tech: 'Fiber Lazer + UV',
    image: IMAGES.heroCreativeCustom360,
    icon: 'package',
    targetPage: 'calculator',
    calcId: 'promo',
    badge: 'B2B Set',
  },
  {
    id: 'p-canvas-wall',
    category: 'hediyelik',
    title: 'Flatbed UV Ahşap & Cam Tablo',
    subtitle: 'Doğrudan cam, MDF veya alüminyum kompozite kabartmalı sanat baskı',
    price: 620,
    unit: 'adet',
    tech: 'Flatbed UV',
    image: IMAGES.heroCreativeFlatbed,
    icon: 'mountain',
    targetPage: 'calculator',
    calcId: 'flatbed-uv',
  },
];

const ProdIcon: React.FC<{ icon: CatalogProduct['icon']; className?: string }> = ({
  icon,
  className = 'w-5 h-5',
}) => {
  switch (icon) {
    case 'coffee':
      return <Coffee className={className} />;
    case 'shirt':
      return <Shirt className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'package':
      return <Package className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'printer':
      return <Printer className={className} />;
    case 'school':
      return <GraduationCap className={className} />;
    case 'mountain':
      return <Mountain className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'gift':
    default:
      return <Gift className={className} />;
  }
};

export const ProductsPage: React.FC = () => {
  const { navigate, addToCart, favorites, toggleFavorite } = useApp();
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [detailProduct, setDetailProduct] = useState<CatalogProduct | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((p) => {
      const catMatch = selectedCat === 'all' || p.category === selectedCat;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tech.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCat, query]);

  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden bg-dark-surface border-b border-dark-outline-variant py-14 md:py-20">
        <SafeImage
          src={IMAGES.categoriesBackdrop}
          alt="Yöresel Dijital Baskı ürün kataloğu"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/85 to-dark-surface/55" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/35 font-mono text-label-sm text-primary">
              <Layers className="w-4 h-4 card-icon-motion" />
              8 KATEGORİ • 12+ ÖNE ÇIKAN ÜRÜN
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Ürün ve Üretim Kataloğumuz
            </h1>
            <p className="text-body-md text-zinc-200/90 text-pretty">
              Kişiye özel hediyeliklerden endüstriyel cephe tabelalarına kadar tüm ürünleri anında
              inceleyin, canlı 3D stüdyoda tasarlayın veya metrekare/adet teklifi alın.
            </p>
          </div>

          <div className="w-full lg:w-96 relative">
            <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ürün veya baskı tekniği ara... (örn: kupa, DTF)"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-dark-surface-container/90 border border-dark-outline-variant text-body-md text-dark-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* FILTER BAR & CATALOG */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <SafeImage
          src={IMAGES.parkurBackdrop}
          alt=""
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-light-surface/85 via-light-surface/75 to-light-surface/90 dark:from-dark-surface/85 dark:via-dark-surface/70 dark:to-dark-surface/90" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`px-4 py-2 rounded-xl text-label-lg transition-colors cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-primary text-on-primary'
                  : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-primary'
              }`}
            >
              Tümü ({CATALOG_PRODUCTS.length})
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCat(c.id)}
                className={`px-4 py-2 rounded-xl text-label-lg transition-colors cursor-pointer ${
                  selectedCat === c.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-primary'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-dark-surface-container border border-dark-outline-variant p-12 text-center text-zinc-200">
              Aradığınız kritere uygun ürün bulunamadı.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
              {filtered.map((prod) => {
                const isFav = favorites.includes(prod.id);
                const isGear = prod.icon === 'cpu';
                return (
                  <article
                    key={prod.id}
                    className="showcase-card group relative overflow-hidden rounded-2xl bg-dark-surface-container border border-dark-outline-variant hover:border-primary flex flex-col justify-between min-h-[340px]"
                  >
                    <SafeImage
                      src={prod.image}
                      alt={prod.title}
                      className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/68 to-black/35 group-hover:via-black/58 transition-colors duration-300" />

                    <div className="relative z-10 p-4 flex items-start justify-between gap-2">
                      {prod.badge ? (
                        <span className="px-2.5 py-1 rounded-full bg-primary text-on-primary text-label-sm font-bold shadow-md">
                          {prod.badge}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-dark-surface/80 border border-primary/35 text-primary font-mono text-[11px]">
                          {prod.tech}
                        </span>
                      )}

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                          onClick={() => toggleFavorite(prod.id)}
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                            isFav
                              ? 'bg-primary border-primary text-on-primary'
                              : 'bg-dark-surface/80 border-dark-outline-variant text-dark-on-surface hover:border-primary'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                        <span className="w-9 h-9 rounded-lg bg-dark-surface/85 border border-primary/40 text-primary flex items-center justify-center">
                          <ProdIcon
                            icon={prod.icon}
                            className={`w-4 h-4 ${isGear ? 'card-icon-gear' : 'card-icon-motion'}`}
                          />
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 p-5 flex flex-col gap-3 mt-auto">
                      <div>
                        <span className="font-mono text-[11px] text-primary">{prod.tech}</span>
                        <h3 className="font-headline text-title-md text-dark-on-surface mt-0.5">
                          {prod.title}
                        </h3>
                        <p className="text-body-sm text-zinc-200/85 mt-1 line-clamp-2">
                          {prod.subtitle}
                        </p>
                      </div>

                      <div className="flex items-baseline justify-between pt-2 border-t border-white/15">
                        <span className="font-headline text-title-lg text-primary tabular-nums">
                          {prod.price.toLocaleString('tr-TR')} ₺
                        </span>
                        <span className="text-label-sm text-zinc-300">/ {prod.unit}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(prod.title, `1 ${prod.unit} • ${prod.tech}`, prod.price)}
                          className="py-2 rounded-xl bg-primary text-on-primary text-label-sm font-bold hover:bg-industrial-orange-hover inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Sepete Ekle</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDetailProduct(prod)}
                          className="py-2 rounded-xl bg-dark-surface/85 border border-primary/40 text-dark-on-surface hover:border-primary text-label-sm font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>İncele</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* PRODUCT DETAIL MODAL */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailProduct(null);
          }}
        >
          <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant shadow-2xl grid grid-cols-1 md:grid-cols-12">
            <div className="relative md:col-span-5 min-h-[220px]">
              <SafeImage
                src={detailProduct.image}
                alt={detailProduct.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            </div>
            <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-label-sm text-primary">{detailProduct.tech}</span>
                  <button
                    type="button"
                    aria-label="Kapat"
                    onClick={() => setDetailProduct(null)}
                    className="w-8 h-8 rounded-lg border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-primary cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-headline text-title-lg text-dark-on-surface">
                  {detailProduct.title}
                </h3>
                <p className="text-body-sm text-zinc-200/85">{detailProduct.subtitle}</p>
                <p className="font-headline text-headline-md text-primary tabular-nums pt-2">
                  {detailProduct.price.toLocaleString('tr-TR')} ₺{' '}
                  <span className="text-body-sm text-zinc-300">/ {detailProduct.unit}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(
                      detailProduct.title,
                      `1 ${detailProduct.unit} • ${detailProduct.tech}`,
                      detailProduct.price
                    );
                    setDetailProduct(null);
                  }}
                  className="w-full py-3 rounded-xl bg-primary text-on-primary text-label-lg hover:bg-industrial-orange-hover inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Üretim Sepetine Ekle</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = detailProduct.targetPage;
                    const calcId = detailProduct.calcId;
                    setDetailProduct(null);
                    navigate(target, undefined, calcId);
                  }}
                  className="w-full py-3 rounded-xl bg-dark-surface border border-primary/40 text-dark-on-surface hover:border-primary text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Wand2 className="w-4 h-4 text-primary" />
                  <span>
                    {detailProduct.targetPage === 'studio'
                      ? 'Kendin Tasarla Stüdyosunda Aç'
                      : 'Özel Ölçü Fiyat Hesapla'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
