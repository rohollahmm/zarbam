import { useState } from 'react';
import { SalonCard } from '../components/Cards';
import { MaterialIcon } from '../components/SafeImage';
import { SALONS } from '../data/zarbamData';
import {
  AddressItem,
  NotificationItem,
  Order,
  RouteName,
  UserProfile,
} from '../types/zarbam';
import { faDigits, formatPrice } from '../utils/format';

export function MyOrdersScreen({ orders, onBack }: { orders: Order[]; onBack: () => void }) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="بازگشت"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
        <h1 className="font-headline text-headline-sm text-on-surface">سفارش‌های من</h1>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-md">
        {orders.map((o) => (
          <article
            key={o.id}
            className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-primary/15 text-primary-light font-label text-label-sm">
                {o.status === 'shipped'
                  ? 'ارسال‌شده'
                  : o.status === 'processing'
                    ? 'در حال پردازش'
                    : 'تحویل‌شده'}
              </span>
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                سفارش #{faDigits(o.id)} • {o.date}
              </span>
            </div>
            <div className="flex justify-between pt-gutter-sm border-t border-outline-variant">
              <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                {faDigits(o.items.length)} قلم کالا
              </span>
              <span className="font-label text-label-lg text-primary-light tabular-nums">
                {formatPrice(o.total)}
              </span>
            </div>
          </article>
        ))}
      </main>
    </>
  );
}

interface ProfileScreenProps {
  user: UserProfile;
  notifications: NotificationItem[];
  onNavigate: (route: RouteName) => void;
}

export function ProfileScreen({ user, notifications, onNavigate }: ProfileScreenProps) {
  const unread = notifications.filter((n) => !n.read).length;

  const rows: { go: RouteName; icon: string; t: string; badge?: string }[] = [
    { go: 'orders', icon: 'local_shipping', t: 'سفارش‌های من' },
    { go: 'favorites', icon: 'favorite', t: 'علاقه‌مندی‌ها و کدهای تخفیف' },
    { go: 'settings', icon: 'location_on', t: 'آدرس‌ها و تنظیمات حساب' },
    {
      go: 'notifications',
      icon: 'notifications',
      t: 'مرکز اعلان‌ها',
      badge: unread > 0 ? `${faDigits(unread)} جدید` : undefined,
    },
    { go: 'support', icon: 'support_agent', t: 'پشتیبانی و سؤالات متداول' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center justify-between">
        <h1 className="font-headline text-headline-md text-on-surface">پروفایل کاربری</h1>
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          aria-label="تنظیمات"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="settings" className="text-[20px]" />
        </button>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl max-w-2xl mx-auto w-full">
        <section className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-surface border-2 border-primary flex items-center justify-center text-primary-light font-headline text-headline-md shrink-0">
              {user.name[0] || 'ز'}
            </div>
            <div>
              <h2 className="font-title text-title-md text-on-surface">{user.name}</h2>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {faDigits(user.phone)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('auth')}
            className="px-gutter-md py-gutter-xs rounded-md bg-surface border border-outline text-primary-light font-label text-label-md shrink-0 hover:border-primary transition-colors"
          >
            ورود / تغییر حساب
          </button>
        </section>

        <section className="bg-surface-container border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
          {rows.map((row) => (
            <button
              key={row.go}
              type="button"
              onClick={() => onNavigate(row.go)}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container-high text-right transition-colors"
            >
              <div className="flex items-center gap-gutter-md">
                <MaterialIcon name={row.icon} className="text-[20px] text-primary-light" />
                <span className="font-body text-body-lg text-on-surface">{row.t}</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                {row.badge && (
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
                    {row.badge}
                  </span>
                )}
                <MaterialIcon name="chevron_left" className="text-[20px] text-on-surface-variant" />
              </div>
            </button>
          ))}
        </section>
      </main>
    </>
  );
}

export function NotificationsScreen({
  notifications,
  onBack,
  onMarkAllRead,
}: {
  notifications: NotificationItem[];
  onBack: () => void;
  onMarkAllRead: () => void;
}) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBack}
            aria-label="بازگشت"
            className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
          >
            <MaterialIcon name="arrow_forward" className="text-[20px]" />
          </button>
          <h1 className="font-headline text-headline-sm text-on-surface">مرکز اعلان‌ها</h1>
        </div>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="font-label text-label-md text-primary-light"
        >
          خواندن همه
        </button>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-md">
        {notifications.map((n) => (
          <article
            key={n.id}
            className={`${
              n.read ? 'bg-surface border-outline-variant' : 'bg-surface-container border-primary'
            } border rounded-xl p-gutter-lg flex flex-col gap-gutter-xs`}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-on-surface">{n.title}</h2>
              <span className="font-label text-label-sm text-primary-light">{n.time}</span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">{n.body}</p>
          </article>
        ))}
      </main>
    </>
  );
}

export function FavoritesScreen({
  favoritesSalons,
  onBack,
  onCopyCode,
  onOpenSalon,
  onToggleFavoriteSalon,
}: {
  favoritesSalons: string[];
  onBack: () => void;
  onCopyCode: () => void;
  onOpenSalon: (id: string) => void;
  onToggleFavoriteSalon: (id: string) => void;
}) {
  const favSalons = SALONS.filter((s) => favoritesSalons.includes(s.id));

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="بازگشت"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
        <h1 className="font-headline text-headline-sm text-on-surface">
          علاقه‌مندی‌ها و تخفیف‌ها
        </h1>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        <div className="bg-surface-container border border-primary rounded-xl p-gutter-lg flex items-center justify-between">
          <div>
            <span className="font-label text-label-sm text-primary-light">۲۰٪ تخفیف فروشگاه</span>
            <h2 className="font-title text-title-md text-on-surface">ZARBAM20</h2>
          </div>
          <button
            type="button"
            onClick={onCopyCode}
            className="px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-md transition-colors"
          >
            کپی کد
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {favSalons.map((s) => (
            <SalonCard
              key={s.id}
              salon={s}
              isFavorite={favoritesSalons.includes(s.id)}
              onOpenSalon={onOpenSalon}
              onToggleFavorite={onToggleFavoriteSalon}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export function SupportScreen({
  onBack,
  onSendMessage,
}: {
  onBack: () => void;
  onSendMessage: (msg: string) => void;
}) {
  const [message, setMessage] = useState('');

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="بازگشت"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
        <h1 className="font-headline text-headline-sm text-on-surface">پشتیبانی و راهنما</h1>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg max-w-2xl mx-auto w-full">
        <div className="bg-surface-container border border-outline-variant rounded-xl divide-y divide-outline-variant">
          <details open className="p-gutter-lg">
            <summary className="font-title text-title-md cursor-pointer">
              چگونه نوبت را لغو یا جابه‌جا کنم؟
            </summary>
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm">
              از بخش «نوبت‌های من» می‌توانید تا ۶ ساعت قبل بدون هزینه زمان نوبت را تغییر دهید.
            </p>
          </details>
          <details className="p-gutter-lg">
            <summary className="font-title text-title-md cursor-pointer">
              ارسال خرید از چند فروشگاه چگونه است؟
            </summary>
            <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm">
              کالاها بر اساس هر فروشنده در سبد خرید دسته‌بندی و به‌صورت مجزا ارسال می‌شوند.
            </p>
          </details>
        </div>

        <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">ارسال پیام به پشتیبانی</h2>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="پیام خود را بنویسید..."
            className="rounded-md bg-surface border border-outline p-gutter-md text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              onSendMessage(message);
              setMessage('');
            }}
            className="py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
          >
            ارسال پیام
          </button>
        </div>
      </main>
    </>
  );
}

export function SettingsScreen({
  addresses,
  onBack,
  onAddAddress,
}: {
  addresses: AddressItem[];
  onBack: () => void;
  onAddAddress: (title: string, full: string) => void;
}) {
  const [title, setTitle] = useState('');
  const [full, setFull] = useState('');

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="بازگشت"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
        <h1 className="font-headline text-headline-sm text-on-surface">آدرس‌ها و تنظیمات</h1>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg max-w-2xl mx-auto w-full">
        {addresses.map((a) => (
          <div
            key={a.id}
            className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg"
          >
            <h3 className="font-title text-title-md text-on-surface">{a.title}</h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">{a.full}</p>
          </div>
        ))}

        <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">افزودن آدرس جدید</h2>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="عنوان آدرس (مثلاً خانه دوم)"
            className="rounded-md bg-surface border border-outline px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            value={full}
            onChange={(e) => setFull(e.target.value)}
            placeholder="نشانی کامل پستی..."
            className="rounded-md bg-surface border border-outline px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              if (!title.trim() || !full.trim()) return;
              onAddAddress(title.trim(), full.trim());
              setTitle('');
              setFull('');
            }}
            className="py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
          >
            ذخیره آدرس
          </button>
        </div>
      </main>
    </>
  );
}

export function AuthScreen({
  user,
  onNavigateHome,
  onSaveUser,
}: {
  user: UserProfile;
  onNavigateHome: () => void;
  onSaveUser: (name: string, phone: string) => void;
}) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);

  return (
    <div className="min-h-screen flex flex-col justify-between p-gutter-xl max-w-md mx-auto w-full">
      <header className="flex items-center justify-between">
        <span className="font-headline text-headline-sm text-primary-light">زَربام</span>
        <button
          type="button"
          onClick={onNavigateHome}
          className="px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant font-label text-label-md"
        >
          بازگشت به اپ
        </button>
      </header>

      <main className="bg-surface-container border border-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg my-auto">
        <h1 className="font-headline text-headline-md text-on-surface">
          ورود سریع با شماره موبایل
        </h1>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="نام و نام خانوادگی"
          className="rounded-md bg-surface border border-outline px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
        />
        <input
          type="tel"
          dir="ltr"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-md bg-surface border border-outline px-gutter-md py-gutter-sm text-on-surface font-body text-body-md text-left tabular-nums focus:border-primary focus:outline-none"
        />
        <button
          type="button"
          onClick={() => onSaveUser(name, phone)}
          className="w-full py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
        >
          ورود و ذخیره اطلاعات
        </button>
      </main>

      <div />
    </div>
  );
}
