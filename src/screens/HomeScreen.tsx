import { SalonCard, ProductCard } from '../components/Cards';
import { MaterialIcon, SafeImage } from '../components/SafeImage';
import {
  CATEGORIES_MEN,
  CATEGORIES_WOMEN,
  PORTFOLIO_ITEMS,
  PRODUCTS,
  SALONS,
  SPECIALISTS,
} from '../data/zarbamData';
import { AudienceFilter, RouteName } from '../types/zarbam';
import { IMAGES, faDigits } from '../utils/format';

interface HomeScreenProps {
  location: string;
  unreadCount: number;
  cartCount: number;
  audience: AudienceFilter;
  favoritesSalons: string[];
  onSetAudience: (audience: AudienceFilter) => void;
  onOpenLocationModal: () => void;
  onNavigate: (route: RouteName, params?: Record<string, string>) => void;
  onToggleFavoriteSalon: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function HomeScreen({
  location,
  unreadCount,
  cartCount,
  audience,
  favoritesSalons,
  onSetAudience,
  onOpenLocationModal,
  onNavigate,
  onToggleFavoriteSalon,
  onAddToCart,
}: HomeScreenProps) {
  const cats = audience === 'men' ? CATEGORIES_MEN : CATEGORIES_WOMEN;
  const filteredSalons = SALONS.filter((s) => audience === 'all' || s.type === audience);

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onOpenLocationModal}
          className="flex items-center gap-gutter-sm text-right min-h-[40px]"
        >
          <span className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-primary-light shrink-0">
            <MaterialIcon name="location_on" className="text-[20px]" />
          </span>
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">موقعیت شما</span>
            <div className="flex items-center gap-gutter-xs">
              <span className="font-title text-title-md text-on-surface">{location}</span>
              <MaterialIcon name="expand_more" className="text-[18px] text-primary-light" />
            </div>
          </div>
        </button>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('notifications')}
            aria-label="اعلان‌ها"
            className="relative w-10 h-10 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors"
          >
            <MaterialIcon name="notifications" className="text-[20px]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -left-1 min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-label text-[10px] flex items-center justify-center tabular-nums">
                {faDigits(unreadCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('cart')}
            aria-label="سبد خرید"
            className="relative w-10 h-10 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary transition-colors"
          >
            <MaterialIcon name="shopping_bag" className="text-[20px]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -left-1 min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-label text-[10px] flex items-center justify-center tabular-nums">
                {faDigits(cartCount)}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-section px-page-margin pt-gutter-lg">
        {/* Search Trigger & Audience Switch + Categories */}
        <section className="flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="w-full flex items-center bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg px-gutter-lg py-gutter-md gap-gutter-md text-right transition-colors"
          >
            <MaterialIcon name="search" className="text-[22px] text-primary-light" />
            <span className="font-body text-body-md text-on-surface-variant flex-1">
              جستجوی آرایشگاه، خدمت، متخصص یا محصول...
            </span>
            <MaterialIcon name="tune" className="text-[20px] text-on-surface-variant" />
          </button>

          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            {(['all', 'women', 'men'] as AudienceFilter[]).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => onSetAudience(a)}
                className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors ${
                  audience === a
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary/50'
                }`}
              >
                {a === 'all' ? 'همه خدمات' : a === 'women' ? 'خدمات زنانه' : 'خدمات مردانه'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-gutter-md pt-gutter-xs">
            {cats.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onNavigate('search')}
                className="flex flex-col items-center gap-gutter-xs group"
              >
                <span className="w-14 h-14 rounded-lg bg-surface-container border border-outline-variant group-hover:border-primary flex items-center justify-center text-primary-light transition-colors">
                  <MaterialIcon name={c.icon} className="text-[24px]" />
                </span>
                <span className="font-label text-label-sm text-on-surface text-center">
                  {c.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Hero Banner */}
        <section className="relative rounded-xl overflow-hidden border border-outline-variant aspect-[16/9] md:aspect-[21/7]">
          <SafeImage
            src={IMAGES.heroLuxurySalon}
            alt="پیشنهاد ویژه زربام"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-gutter-lg flex items-end justify-between gap-gutter-md">
            <div>
              <span className="inline-flex px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-sm">
                پیشنهاد ویژه آذرماه
              </span>
              <h1 className="font-headline text-headline-sm md:text-headline-md text-on-surface mt-gutter-xs">
                تا ۲۵٪ تخفیف رزرو اول سالن‌های منتخب
              </h1>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('favorites')}
              className="shrink-0 px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-md whitespace-nowrap transition-colors"
            >
              مشاهده
            </button>
          </div>
        </section>

        {/* Nearby Salons */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-on-surface">
              آرایشگاه‌های نزدیک شما
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('search')}
              className="inline-flex items-center gap-gutter-xs text-primary-light font-label text-label-md whitespace-nowrap"
            >
              <span className="tabular-nums">مشاهده همه ({faDigits(filteredSalons.length)})</span>
              <MaterialIcon name="chevron_left" className="text-[16px]" />
            </button>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-gutter-md overflow-x-auto no-scrollbar pb-gutter-xs">
            {filteredSalons.slice(0, 6).map((s) => (
              <SalonCard
                key={s.id}
                salon={s}
                horizontal
                isFavorite={favoritesSalons.includes(s.id)}
                onOpenSalon={(id) => onNavigate('salon', { id })}
                onToggleFavorite={onToggleFavoriteSalon}
              />
            ))}
          </div>
        </section>

        {/* Top Specialists */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-on-surface">متخصصان برتر</h2>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-gutter-xs text-primary-light font-label text-label-md whitespace-nowrap"
            >
              <span>گالری نمونه‌کارها</span>
              <MaterialIcon name="chevron_left" className="text-[16px]" />
            </button>
          </div>

          <div className="flex md:grid md:grid-cols-5 gap-gutter-md overflow-x-auto no-scrollbar pb-gutter-xs">
            {SPECIALISTS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => onNavigate('specialist', { id: sp.id })}
                className="w-40 md:w-full shrink-0 bg-surface-container border border-outline-variant hover:border-primary rounded-lg p-gutter-md flex flex-col items-center text-center gap-gutter-sm transition-colors"
              >
                <SafeImage
                  src={sp.img}
                  alt={sp.name}
                  className="w-16 h-16 rounded-full object-cover border border-primary"
                />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">{sp.name}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{sp.role}</p>
                </div>
                <span className="font-label text-label-sm text-primary-light tabular-nums">
                  {faDigits(sp.rating)} ★ • {faDigits(sp.exp)} سال
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Portfolio Preview */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-on-surface">نمونه‌کارهای جدید</h2>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-gutter-xs text-primary-light font-label text-label-md whitespace-nowrap"
            >
              <span>گالری کامل</span>
              <MaterialIcon name="chevron_left" className="text-[16px]" />
            </button>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 gap-gutter-sm">
            {PORTFOLIO_ITEMS.slice(0, 5).map((pf, idx) => (
              <button
                key={pf.id}
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={`relative rounded-lg overflow-hidden aspect-[3/4] border border-outline-variant hover:border-primary text-right transition-colors ${
                  idx >= 3 ? 'hidden md:block' : ''
                }`}
              >
                <SafeImage src={pf.img} alt={pf.title} className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 p-gutter-sm bg-gradient-to-t from-background via-background/90 to-transparent">
                  <span className="font-label text-label-sm text-on-surface block">{pf.title}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Best-selling Products */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-on-surface">
              محصولات پرفروش فروشگاه
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-gutter-xs text-primary-light font-label text-label-md whitespace-nowrap"
            >
              <span>ورود به فروشگاه</span>
              <MaterialIcon name="chevron_left" className="text-[16px]" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
            {PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenProduct={(id) => onNavigate('product', { id })}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
