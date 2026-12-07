import { useEffect, useMemo, useRef, useState } from 'react';
import { MaterialIcon, SafeImage } from './components/SafeImage';
import {
  DEFAULT_STATE,
  DISTRICTS,
  SERVICES_TEMPLATE,
  SPECIALISTS,
} from './data/zarbamData';
import { BookingFlowScreen, MyBookingsScreen } from './screens/BookingScreens';
import { HomeScreen } from './screens/HomeScreen';
import {
  AuthScreen,
  FavoritesScreen,
  MyOrdersScreen,
  NotificationsScreen,
  ProfileScreen,
  SettingsScreen,
  SupportScreen,
} from './screens/ProfileScreens';
import {
  PortfolioGalleryScreen,
  SalonProfileScreen,
  SpecialistProfileScreen,
} from './screens/SalonScreens';
import { SearchScreen } from './screens/SearchScreen';
import {
  CartCheckoutScreen,
  ProductDetailsScreen,
  ShopHomeScreen,
  StoreProfileScreen,
} from './screens/ShopScreens';
import {
  AppState,
  AudienceFilter,
  BookingDraft,
  PortfolioItem,
  RouteEntry,
  RouteName,
  SortOption,
} from './types/zarbam';
import { faDigits, safeReadStorage, safeWriteStorage } from './utils/format';

type ModalState =
  | { type: 'none' }
  | { type: 'location' }
  | { type: 'portfolio'; item: PortfolioItem };

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const saved = safeReadStorage();
    return saved ? { ...DEFAULT_STATE, ...saved } : DEFAULT_STATE;
  });

  const [history, setHistory] = useState<RouteEntry[]>([]);
  const [route, setRoute] = useState<RouteEntry>({ name: 'home', params: {} });

  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('nearest');
  const [mapView, setMapView] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    salonId: 's1',
    serviceId: 'srv1',
    specialistId: 'sp1',
    date: 'سه‌شنبه ۱۸ آذر',
    time: '۱۳:۰۰',
    step: 1,
  });

  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    safeWriteStorage(state);
  }, [state]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  };

  const navigate = (name: RouteName, params: Record<string, string> = {}, pushHistory = true) => {
    if (pushHistory && route.name !== name) {
      setHistory((prev) => [...prev, route]);
    }
    setRoute({ name, params });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      navigate(prev.name, prev.params || {}, false);
    } else {
      navigate('home', {}, false);
    }
  };

  const toggleFavoriteSalon = (salonId: string) => {
    setState((prev) => {
      const exists = prev.favoritesSalons.includes(salonId);
      const next = exists
        ? prev.favoritesSalons.filter((id) => id !== salonId)
        : [...prev.favoritesSalons, salonId];
      return { ...prev, favoritesSalons: next };
    });
    const currentlyFav = state.favoritesSalons.includes(salonId);
    showToast(currentlyFav ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد');
  };

  const addToCart = (productId: string) => {
    setState((prev) => {
      const existing = prev.cart.find((item) => item.productId === productId);
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.productId === productId ? { ...item, qty: item.qty + 1 } : item,
          )
        : [...prev.cart, { productId, qty: 1 }];
      return { ...prev, cart: nextCart };
    });
    showToast('محصول به سبد خرید اضافه شد');
  };

  const startBooking = (salonId: string, serviceId = 'srv1', specialistId = 'sp1') => {
    setBookingDraft({
      salonId: salonId || 's1',
      serviceId: serviceId || 'srv1',
      specialistId: specialistId || 'sp1',
      date: 'سه‌شنبه ۱۸ آذر',
      time: '۱۳:۰۰',
      step: 1,
    });
    navigate('booking');
  };

  const confirmBooking = () => {
    const srv =
      SERVICES_TEMPLATE.find((x) => x.id === bookingDraft.serviceId) || SERVICES_TEMPLATE[0];
    const newId = `ZB-${Math.floor(5000 + Math.random() * 4000)}`;
    setState((prev) => ({
      ...prev,
      bookings: [
        {
          id: newId,
          salonId: bookingDraft.salonId,
          serviceName: srv.name,
          specialistId: bookingDraft.specialistId,
          date: bookingDraft.date,
          time: bookingDraft.time,
          price: srv.price,
          status: 'confirmed',
        },
        ...prev.bookings,
      ],
      notifications: [
        {
          id: `n${Date.now()}`,
          title: 'ثبت موفق نوبت جدید',
          body: `نوبت ${srv.name} برای ${bookingDraft.date} ساعت ${bookingDraft.time} ثبت شد.`,
          time: 'هم‌اکنون',
          read: false,
          cat: 'نوبت‌ها',
        },
        ...prev.notifications,
      ],
    }));
    showToast('نوبت شما با موفقیت ثبت شد');
    navigate('bookings', {}, false);
  };

  const totalCartQty = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.qty, 0),
    [state.cart],
  );

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications],
  );

  const hideBottomNav = route.name === 'booking' || route.name === 'cart' || route.name === 'auth';

  const activeNavGroup: RouteName =
    (
      {
        home: 'home',
        search: 'search',
        salon: 'search',
        specialist: 'search',
        portfolio: 'search',
        bookings: 'bookings',
        shop: 'shop',
        store: 'shop',
        product: 'shop',
        profile: 'profile',
        notifications: 'profile',
        orders: 'profile',
        favorites: 'profile',
        support: 'profile',
        settings: 'profile',
      } as Partial<Record<RouteName, RouteName>>
    )[route.name] || 'home';

  const navItems: { id: RouteName; icon: string; label: string }[] = [
    { id: 'home', icon: 'home', label: 'خانه' },
    { id: 'search', icon: 'search', label: 'جستجو' },
    { id: 'bookings', icon: 'calendar_month', label: 'نوبت‌های من' },
    { id: 'shop', icon: 'storefront', label: 'فروشگاه' },
    { id: 'profile', icon: 'person', label: 'پروفایل' },
  ];

  const renderScreen = () => {
    switch (route.name) {
      case 'home':
        return (
          <HomeScreen
            location={state.location}
            unreadCount={unreadCount}
            cartCount={totalCartQty}
            audience={audience}
            favoritesSalons={state.favoritesSalons}
            onSetAudience={setAudience}
            onOpenLocationModal={() => setModal({ type: 'location' })}
            onNavigate={(r, p) => navigate(r, p)}
            onToggleFavoriteSalon={toggleFavoriteSalon}
            onAddToCart={addToCart}
          />
        );
      case 'search':
        return (
          <SearchScreen
            searchQuery={searchQuery}
            audience={audience}
            onlyDiscount={onlyDiscount}
            sortBy={sortBy}
            mapView={mapView}
            favoritesSalons={state.favoritesSalons}
            onChangeSearch={setSearchQuery}
            onSetAudience={setAudience}
            onToggleDiscount={() => setOnlyDiscount((v) => !v)}
            onSetSort={setSortBy}
            onToggleMapView={() => setMapView((v) => !v)}
            onNavigate={(r, p) => navigate(r, p)}
            onToggleFavoriteSalon={toggleFavoriteSalon}
          />
        );
      case 'salon':
        return (
          <SalonProfileScreen
            salonId={route.params?.id || 's1'}
            isFavorite={state.favoritesSalons.includes(route.params?.id || 's1')}
            onBack={goBack}
            onShare={(name) => showToast(`لینک ${name} کپی شد`)}
            onToggleFavorite={toggleFavoriteSalon}
            onStartBooking={startBooking}
            onNavigate={(r, p) => navigate(r, p)}
            onAddToCart={addToCart}
          />
        );
      case 'specialist':
        return (
          <SpecialistProfileScreen
            specialistId={route.params?.id || 'sp1'}
            onBack={goBack}
            onStartBooking={(salonId, serviceId, specId) =>
              startBooking(salonId, serviceId, specId)
            }
          />
        );
      case 'portfolio':
        return (
          <PortfolioGalleryScreen
            onBack={goBack}
            onOpenPortfolioModal={(item) => setModal({ type: 'portfolio', item })}
          />
        );
      case 'booking':
        return (
          <BookingFlowScreen
            draft={bookingDraft}
            existingBookings={state.bookings}
            onUpdateDraft={setBookingDraft}
            onBack={goBack}
            onConfirmBooking={confirmBooking}
          />
        );
      case 'bookings':
        return (
          <MyBookingsScreen
            bookings={state.bookings}
            onRescheduleBooking={(id) => {
              setState((prev) => ({
                ...prev,
                bookings: prev.bookings.map((b) =>
                  b.id === id ? { ...b, time: b.time === '۱۳:۰۰' ? '۱۵:۳۰' : '۱۳:۰۰' } : b,
                ),
              }));
              showToast('ساعت نوبت به‌روزرسانی شد');
            }}
            onCancelBooking={(id) => {
              setState((prev) => ({
                ...prev,
                bookings: prev.bookings.map((b) =>
                  b.id === id ? { ...b, status: 'cancelled' } : b,
                ),
              }));
              showToast('نوبت لغو شد');
            }}
          />
        );
      case 'shop':
        return (
          <ShopHomeScreen
            cartCount={totalCartQty}
            onNavigate={(r, p) => navigate(r, p)}
            onAddToCart={addToCart}
          />
        );
      case 'store':
        return (
          <StoreProfileScreen
            storeId={route.params?.id || 'st1'}
            onBack={goBack}
            onNavigate={(r, p) => navigate(r, p)}
            onAddToCart={addToCart}
          />
        );
      case 'product':
        return (
          <ProductDetailsScreen
            productId={route.params?.id || 'p1'}
            onBack={goBack}
            onNavigate={(r, p) => navigate(r, p)}
            onAddToCart={addToCart}
          />
        );
      case 'cart':
        return (
          <CartCheckoutScreen
            cart={state.cart}
            promoApplied={state.promoApplied}
            onBack={goBack}
            onNavigate={(r) => navigate(r)}
            onIncrementQty={(productId) => {
              setState((prev) => ({
                ...prev,
                cart: prev.cart.map((c) =>
                  c.productId === productId ? { ...c, qty: c.qty + 1 } : c,
                ),
              }));
            }}
            onDecrementQty={(productId) => {
              setState((prev) => ({
                ...prev,
                cart: prev.cart
                  .map((c) => (c.productId === productId ? { ...c, qty: c.qty - 1 } : c))
                  .filter((c) => c.qty > 0),
              }));
            }}
            onApplyPromo={(code) => {
              if (code.trim().toUpperCase() === 'ZARBAM20') {
                setState((prev) => ({ ...prev, promoApplied: true }));
                showToast('کد تخفیف ۲۰٪ اعمال شد');
              } else {
                showToast('کد تخفیف معتبر نیست (ZARBAM20)');
              }
            }}
            onPlaceOrder={(total) => {
              setState((prev) => ({
                ...prev,
                orders: [
                  {
                    id: `ZB-${Math.floor(9100 + Math.random() * 800)}`,
                    date: 'امروز',
                    status: 'processing',
                    total,
                    items: [...prev.cart],
                  },
                  ...prev.orders,
                ],
                cart: [],
                promoApplied: false,
              }));
              showToast('سفارش شما با موفقیت ثبت شد');
              navigate('orders', {}, false);
            }}
          />
        );
      case 'orders':
        return <MyOrdersScreen orders={state.orders} onBack={goBack} />;
      case 'profile':
        return (
          <ProfileScreen
            user={state.user}
            notifications={state.notifications}
            onNavigate={(r) => navigate(r)}
          />
        );
      case 'notifications':
        return (
          <NotificationsScreen
            notifications={state.notifications}
            onBack={goBack}
            onMarkAllRead={() =>
              setState((prev) => ({
                ...prev,
                notifications: prev.notifications.map((n) => ({ ...n, read: true })),
              }))
            }
          />
        );
      case 'favorites':
        return (
          <FavoritesScreen
            favoritesSalons={state.favoritesSalons}
            onBack={goBack}
            onCopyCode={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText('ZARBAM20').catch(() => {});
              }
              showToast('کد ZARBAM20 کپی شد');
            }}
            onOpenSalon={(id) => navigate('salon', { id })}
            onToggleFavoriteSalon={toggleFavoriteSalon}
          />
        );
      case 'support':
        return (
          <SupportScreen
            onBack={goBack}
            onSendMessage={(msg) => {
              if (!msg.trim()) {
                showToast('لطفاً پیام خود را وارد کنید');
                return;
              }
              showToast('پیام شما برای پشتیبانی ارسال شد');
            }}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            addresses={state.addresses}
            onBack={goBack}
            onAddAddress={(title, full) => {
              setState((prev) => ({
                ...prev,
                addresses: [
                  ...prev.addresses,
                  { id: `a${Date.now()}`, title, full, postal: '۱۹۹۱۲۳۴۵۶۷' },
                ],
              }));
              showToast('آدرس جدید ذخیره شد');
            }}
          />
        );
      case 'auth':
        return (
          <AuthScreen
            user={state.user}
            onNavigateHome={() => navigate('home', {}, false)}
            onSaveUser={(name, phone) => {
              setState((prev) => ({
                ...prev,
                user: {
                  ...prev.user,
                  name: name.trim() || 'کاربر زربام',
                  phone: phone.trim() || '09123456789',
                },
              }));
              showToast('اطلاعات حساب ذخیره شد');
              navigate('profile', {}, false);
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full max-w-5xl mx-auto bg-background flex flex-col relative overflow-x-hidden md:border-x md:border-outline-variant">
      <div className={`flex-1 flex flex-col ${hideBottomNav ? '' : 'pb-24'}`}>
        {renderScreen()}
      </div>

      {/* Fixed 5-Tab Bottom Navigation */}
      {!hideBottomNav && (
        <nav
          aria-label="منوی اصلی"
          className="fixed bottom-0 inset-x-0 z-40 max-w-5xl mx-auto bg-surface border-t border-outline-variant px-gutter-sm py-gutter-sm grid grid-cols-5 items-center"
        >
          {navItems.map((item) => {
            const isActive = activeNavGroup === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setHistory([]);
                  navigate(item.id, {}, false);
                }}
                className={`relative flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <MaterialIcon name={item.icon} className="text-[22px]" filled={isActive} />
                {item.id === 'shop' && totalCartQty > 0 && (
                  <span className="absolute top-0 left-1/4 min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
                    {faDigits(totalCartQty)}
                  </span>
                )}
                <span className="font-label text-label-sm whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Reusable Bottom Sheet / Modal Container */}
      {modal.type !== 'none' && (
        <div
          className="fixed inset-0 z-50 max-w-5xl mx-auto bg-background/80 flex items-end md:items-center justify-center p-0 md:p-gutter-lg"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal({ type: 'none' });
          }}
        >
          <div className="w-full md:max-w-md bg-surface border-t md:border border-outline rounded-t-xl md:rounded-xl p-gutter-xl flex flex-col gap-gutter-lg max-h-[85vh] overflow-y-auto">
            {modal.type === 'location' && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-headline-sm">انتخاب شهر و محله</h3>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'none' })}
                    aria-label="بستن"
                    className="text-on-surface-variant hover:text-on-surface w-8 h-8 flex items-center justify-center"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  {DISTRICTS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setState((prev) => ({ ...prev, location: d }));
                        setModal({ type: 'none' });
                      }}
                      className={`w-full text-right px-gutter-lg py-gutter-md rounded-md bg-surface-container border ${
                        state.location === d
                          ? 'border-primary text-primary-light'
                          : 'border-outline-variant text-on-surface'
                      } font-body text-body-md transition-colors`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </>
            )}

            {modal.type === 'portfolio' && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-headline-sm">{modal.item.title}</h3>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'none' })}
                    aria-label="بستن"
                    className="text-on-surface-variant hover:text-on-surface w-8 h-8 flex items-center justify-center"
                  >
                    ✕
                  </button>
                </div>
                <SafeImage
                  src={modal.item.img}
                  alt={modal.item.title}
                  className="w-full rounded-lg aspect-[3/4] object-cover"
                />
                <div>
                  <p className="font-body text-body-md text-primary-light">
                    {(SPECIALISTS.find((x) => x.id === modal.item.specId) || SPECIALISTS[0]).name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const pf = modal.item;
                    setModal({ type: 'none' });
                    startBooking(pf.salonId, 'srv1', pf.specId);
                  }}
                  className="w-full py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
                >
                  رزرو نوبت با این متخصص
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-20 inset-x-4 max-w-sm mx-auto z-50 bg-surface-container-high border border-primary rounded-lg px-gutter-lg py-gutter-md flex items-center gap-gutter-sm text-on-surface shadow-lg">
          <MaterialIcon name="check_circle" className="text-[20px] text-primary-light shrink-0" />
          <span className="font-body text-body-md">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
