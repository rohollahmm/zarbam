import { useState } from 'react';
import { ProductCard } from '../components/Cards';
import { MaterialIcon, SafeImage } from '../components/SafeImage';
import {
  PORTFOLIO_ITEMS,
  PRODUCTS,
  SALONS,
  SERVICES_TEMPLATE,
  SPECIALISTS,
} from '../data/zarbamData';
import { PortfolioItem, RouteName, SalonTab } from '../types/zarbam';
import { faDigits, formatPrice } from '../utils/format';

interface SalonProfileScreenProps {
  salonId: string;
  isFavorite: boolean;
  onBack: () => void;
  onShare: (name: string) => void;
  onToggleFavorite: (id: string) => void;
  onStartBooking: (salonId: string, serviceId?: string, specialistId?: string) => void;
  onNavigate: (route: RouteName, params?: Record<string, string>) => void;
  onAddToCart: (id: string) => void;
}

export function SalonProfileScreen({
  salonId,
  isFavorite,
  onBack,
  onShare,
  onToggleFavorite,
  onStartBooking,
  onNavigate,
  onAddToCart,
}: SalonProfileScreenProps) {
  const [tab, setTab] = useState<SalonTab>('services');
  const salon = SALONS.find((x) => x.id === salonId) || SALONS[0];
  const salonSpecs = SPECIALISTS.filter((sp) => sp.salonId === salon.id || sp.salonId === 's1').slice(0, 3);
  const salonServices = SERVICES_TEMPLATE.filter(
    (srv) => srv.type === 'both' || srv.type === salon.type,
  );

  const tabs: { k: SalonTab; t: string }[] = [
    { k: 'services', t: 'خدمات' },
    { k: 'portfolio', t: 'نمونه‌کارها' },
    { k: 'specialists', t: 'متخصصان' },
    { k: 'reviews', t: 'نظرات' },
    { k: 'shop', t: 'فروشگاه' },
    { k: 'about', t: 'معرفی' },
  ];

  return (
    <>
      <div className="relative h-56 md:h-72 w-full overflow-hidden">
        <SafeImage src={salon.img} alt={salon.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/60" />
        <header className="absolute top-0 inset-x-0 px-page-margin py-gutter-md flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="بازگشت"
            className="w-10 h-10 rounded-full bg-surface/90 border border-outline-variant flex items-center justify-center text-on-surface"
          >
            <MaterialIcon name="arrow_forward" className="text-[20px]" />
          </button>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onShare(salon.name)}
              aria-label="اشتراک‌گذاری"
              className="w-10 h-10 rounded-full bg-surface/90 border border-outline-variant flex items-center justify-center text-on-surface"
            >
              <MaterialIcon name="share" className="text-[20px]" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(salon.id)}
              aria-label="علاقه‌مندی"
              className={`w-10 h-10 rounded-full bg-surface/90 border border-outline-variant flex items-center justify-center ${
                isFavorite ? 'text-primary-light' : 'text-on-surface'
              }`}
            >
              <MaterialIcon name="favorite" className="text-[20px]" filled={isFavorite} />
            </button>
          </div>
        </header>
      </div>

      <section className="px-page-margin -mt-10 relative z-10 flex flex-col gap-gutter-lg">
        <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <SafeImage
              src={salon.img}
              alt={`لوگو ${salon.name}`}
              className="w-16 h-16 rounded-lg object-cover border border-primary shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h1 className="font-headline text-headline-md text-on-surface truncate">
                  {salon.name}
                </h1>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-surface border border-outline text-primary-light font-label text-label-sm shrink-0">
                  {salon.type === 'women' ? 'زنانه' : 'مردانه'}
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm mt-gutter-xs">
                <MaterialIcon name="star" className="text-[16px] text-primary-light" filled />
                <span className="font-label text-label-md text-primary-light tabular-nums">
                  {faDigits(salon.rating)}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  ({faDigits(salon.reviews)} نظر)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant text-on-surface-variant font-body text-body-sm">
            <div className="flex items-center gap-gutter-sm">
              <MaterialIcon name="location_on" className="text-[18px] text-primary-light" />
              <span className="tabular-nums">
                تهران، {salon.district} • {faDigits(salon.distKm)} کیلومتر
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <MaterialIcon name="schedule" className="text-[18px] text-primary-light" />
              <span className="tabular-nums">
                همه‌روزه {salon.hours} • تلفن: {faDigits(salon.phone)}
              </span>
            </div>
          </div>
        </div>

        {/* 6 Tabs */}
        <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar border-b border-outline-variant pb-gutter-sm">
          {tabs.map((x) => (
            <button
              key={x.k}
              type="button"
              onClick={() => setTab(x.k)}
              className={`shrink-0 px-gutter-md py-gutter-sm rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                tab === x.k
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {x.t}
            </button>
          ))}
        </div>

        {tab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {salonServices.map((srv) => (
              <article
                key={srv.id}
                className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm justify-between"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">{srv.name}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                      {faDigits(srv.duration)} دقیقه • {srv.desc}
                    </p>
                  </div>
                  <span className="font-label text-label-lg text-primary-light tabular-nums shrink-0">
                    {formatPrice(srv.price)}
                  </span>
                </div>
                <div className="flex justify-end pt-gutter-sm border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onStartBooking(salon.id, srv.id)}
                    className="px-gutter-lg py-gutter-xs rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-md transition-colors"
                  >
                    رزرو نوبت
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === 'portfolio' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm">
            {PORTFOLIO_ITEMS.map((pf) => (
              <button
                key={pf.id}
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="rounded-lg overflow-hidden aspect-[3/4] border border-outline-variant hover:border-primary transition-colors"
              >
                <SafeImage src={pf.img} alt={pf.title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {tab === 'specialists' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {salonSpecs.map((sp) => (
              <div
                key={sp.id}
                className="bg-surface-container border border-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('specialist', { id: sp.id })}
                  className="shrink-0"
                >
                  <SafeImage
                    src={sp.img}
                    alt={sp.name}
                    className="w-14 h-14 rounded-full object-cover border border-primary"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('specialist', { id: sp.id })}
                  className="flex-1 text-right"
                >
                  <h4 className="font-title text-title-md text-on-surface">{sp.name}</h4>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {sp.role} • {faDigits(sp.rating)} ★
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onStartBooking(salon.id, 'srv1', sp.id)}
                  className="px-gutter-md py-gutter-xs rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-md shrink-0"
                >
                  رزرو
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'reviews' && (
          <div className="flex flex-col gap-gutter-md">
            <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">مهسا تهرانی</span>
                <span className="font-label text-label-md text-primary-light tabular-nums">
                  ۵.۰ ★
                </span>
              </div>
              <span className="font-label text-label-sm text-success block mt-gutter-xs">
                تأیید دریافت خدمت • ۱۲ آذر ۱۴۰۵
              </span>
              <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
                تجربه‌ای فوق‌العاده، تمیزی محیط و دقت متخصصان عالی بود.
              </p>
            </div>
          </div>
        )}

        {tab === 'shop' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            {PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenProduct={(id) => onNavigate('product', { id })}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}

        {tab === 'about' && (
          <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg">
            <h3 className="font-title text-title-md text-on-surface mb-gutter-xs">
              درباره {salon.name}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">{salon.desc}</p>
          </div>
        )}
      </section>
    </>
  );
}

interface SpecialistProfileScreenProps {
  specialistId: string;
  onBack: () => void;
  onStartBooking: (salonId: string, serviceId: string, specialistId: string) => void;
}

export function SpecialistProfileScreen({
  specialistId,
  onBack,
  onStartBooking,
}: SpecialistProfileScreenProps) {
  const sp = SPECIALISTS.find((x) => x.id === specialistId) || SPECIALISTS[0];

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="بازگشت"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
        <h1 className="font-headline text-headline-sm text-on-surface">پروفایل متخصص</h1>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        <section className="bg-surface-container border border-outline-variant rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
          <SafeImage
            src={sp.img}
            alt={sp.name}
            className="w-24 h-24 rounded-full object-cover border-2 border-primary"
          />
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">{sp.name}</h2>
            <p className="font-body text-body-md text-primary-light">{sp.role}</p>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-sm max-w-md">
              {sp.bio}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-gutter-md w-full pt-gutter-md border-t border-outline-variant">
            <div>
              <span className="font-title text-title-md text-primary-light tabular-nums block">
                {faDigits(sp.rating)} ★
              </span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {faDigits(sp.reviews)} نظر
              </span>
            </div>
            <div>
              <span className="font-title text-title-md text-on-surface tabular-nums block">
                {faDigits(sp.exp)} سال
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">سابقه</span>
            </div>
            <div>
              <span className="font-title text-title-md text-on-surface tabular-nums block">
                +۴۵۰
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">رزرو موفق</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartBooking(sp.salonId, 'srv1', sp.id)}
            className="w-full md:w-auto px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
          >
            رزرو نوبت با {sp.name}
          </button>
        </section>
      </main>
    </>
  );
}

interface PortfolioGalleryScreenProps {
  onBack: () => void;
  onOpenPortfolioModal: (item: PortfolioItem) => void;
}

export function PortfolioGalleryScreen({
  onBack,
  onOpenPortfolioModal,
}: PortfolioGalleryScreenProps) {
  const [selectedCat, setSelectedCat] = useState('همه');
  const cats = ['همه', 'رنگ و مش', 'میکاپ', 'طراحی ناخن', 'کراتین', 'اصلاح ریش'];
  const items = PORTFOLIO_ITEMS.filter((x) => selectedCat === 'همه' || x.cat === selectedCat);

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onBack}
              aria-label="بازگشت"
              className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface"
            >
              <MaterialIcon name="arrow_forward" className="text-[20px]" />
            </button>
            <h1 className="font-headline text-headline-sm text-on-surface">گالری نمونه‌کارها</h1>
          </div>
          <span className="font-label text-label-md text-primary-light tabular-nums">
            {faDigits(items.length)} نمونه‌کار
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCat(c)}
              className={`shrink-0 px-gutter-lg py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                selectedCat === c
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container border border-outline-variant text-on-surface'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      <main className="px-page-margin pt-gutter-lg grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
        {items.map((pf) => {
          const sp = SPECIALISTS.find((x) => x.id === pf.specId) || SPECIALISTS[0];
          return (
            <button
              key={pf.id}
              type="button"
              onClick={() => onOpenPortfolioModal(pf)}
              className="relative rounded-lg overflow-hidden aspect-[3/4] border border-outline-variant hover:border-primary text-right transition-colors"
            >
              <SafeImage src={pf.img} alt={pf.title} className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-gutter-md bg-gradient-to-t from-background via-background/95 to-transparent">
                <h3 className="font-label text-label-lg text-on-surface">{pf.title}</h3>
                <p className="font-body text-body-sm text-primary-light">{sp.name}</p>
              </div>
            </button>
          );
        })}
      </main>
    </>
  );
}
