import { SalonCard } from '../components/Cards';
import { MaterialIcon } from '../components/SafeImage';
import { SALONS } from '../data/zarbamData';
import { AudienceFilter, RouteName, SortOption } from '../types/zarbam';
import { faDigits } from '../utils/format';

interface SearchScreenProps {
  searchQuery: string;
  audience: AudienceFilter;
  onlyDiscount: boolean;
  sortBy: SortOption;
  mapView: boolean;
  favoritesSalons: string[];
  onChangeSearch: (q: string) => void;
  onSetAudience: (a: AudienceFilter) => void;
  onToggleDiscount: () => void;
  onSetSort: (s: SortOption) => void;
  onToggleMapView: () => void;
  onNavigate: (route: RouteName, params?: Record<string, string>) => void;
  onToggleFavoriteSalon: (id: string) => void;
}

export function SearchScreen({
  searchQuery,
  audience,
  onlyDiscount,
  sortBy,
  mapView,
  favoritesSalons,
  onChangeSearch,
  onSetAudience,
  onToggleDiscount,
  onSetSort,
  onToggleMapView,
  onNavigate,
  onToggleFavoriteSalon,
}: SearchScreenProps) {
  const list = SALONS.filter((s) => {
    const matchQ =
      !searchQuery ||
      s.name.includes(searchQuery) ||
      s.district.includes(searchQuery) ||
      s.desc.includes(searchQuery);
    const matchA = audience === 'all' || s.type === audience;
    const matchD = !onlyDiscount || s.discount > 0;
    return matchQ && matchA && matchD;
  }).sort((a, b) => {
    if (sortBy === 'nearest') return a.distKm - b.distKm;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.minPrice - b.minPrice;
  });

  const pinPositions = [
    'top-20 right-10 md:right-24',
    'top-44 left-10 md:left-28',
    'bottom-20 right-20 md:right-48',
    'bottom-28 left-20 md:left-48',
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="flex-1 flex items-center bg-surface-container border border-outline-variant focus-within:border-primary rounded-lg px-gutter-md py-gutter-sm gap-gutter-sm">
            <MaterialIcon name="search" className="text-[20px] text-primary-light shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="جستجوی نام سالن، محله یا خدمت..."
              className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={onToggleMapView}
            className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-lg bg-surface-container border border-outline text-primary-light font-label text-label-md hover:border-primary transition-colors"
          >
            <MaterialIcon name={mapView ? 'view_list' : 'map'} className="text-[18px]" />
            <span>{mapView ? 'لیست' : 'نقشه'}</span>
          </button>
        </div>

        <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
          {(['all', 'women', 'men'] as AudienceFilter[]).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => onSetAudience(a)}
              className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                audience === a
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container border border-outline-variant text-on-surface'
              }`}
            >
              {a === 'all' ? 'همه' : a === 'women' ? 'زنانه' : 'مردانه'}
            </button>
          ))}

          <button
            type="button"
            onClick={onToggleDiscount}
            className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
              onlyDiscount
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container border border-outline text-on-surface'
            }`}
          >
            تخفیف‌دار
          </button>

          {(
            [
              { k: 'nearest', t: 'نزدیک‌ترین' },
              { k: 'rating', t: 'بالاترین امتیاز' },
              { k: 'cheap', t: 'ارزان‌ترین' },
            ] as { k: SortOption; t: string }[]
          ).map((s) => (
            <button
              key={s.k}
              type="button"
              onClick={() => onSetSort(s.k)}
              className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                sortBy === s.k
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container border border-outline-variant text-on-surface'
              }`}
            >
              {s.t}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between">
          <span className="font-body text-body-md text-on-surface-variant tabular-nums">
            {faDigits(list.length)} آرایشگاه یافت شد
          </span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              className="font-label text-label-md text-primary-light"
            >
              پاک کردن جستجو
            </button>
          )}
        </div>

        {mapView ? (
          <div
            className="relative w-full h-96 rounded-xl bg-surface border border-outline overflow-hidden"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #2A2A2E 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          >
            <div className="absolute top-4 right-4 px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface">
              نقشه تعاملی تهران
            </div>

            {list.slice(0, 4).map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate('salon', { id: s.id })}
                className={`absolute ${pinPositions[idx]} flex flex-col items-center group`}
              >
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums shadow-md group-hover:bg-primary-light transition-colors">
                  {faDigits(s.rating)} ★ {s.name.split(' ').slice(-1)[0]}
                </span>
                <MaterialIcon name="location_on" className="text-[26px] text-primary" filled />
              </button>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="py-section flex flex-col items-center text-center gap-gutter-md">
            <MaterialIcon name="search_off" className="text-[40px] text-on-surface-variant" />
            <p className="font-body text-body-md text-on-surface-variant">
              نتیجه‌ای با این فیلتر یافت نشد.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {list.map((s) => (
              <SalonCard
                key={s.id}
                salon={s}
                isFavorite={favoritesSalons.includes(s.id)}
                onOpenSalon={(id) => onNavigate('salon', { id })}
                onToggleFavorite={onToggleFavoriteSalon}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
