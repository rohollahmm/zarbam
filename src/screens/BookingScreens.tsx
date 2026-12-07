import { useState } from 'react';
import { MaterialIcon, SafeImage } from '../components/SafeImage';
import { SALONS, SERVICES_TEMPLATE, SPECIALISTS } from '../data/zarbamData';
import { Booking, BookingDraft, BookingTab } from '../types/zarbam';
import { faDigits, formatPrice } from '../utils/format';

interface BookingFlowScreenProps {
  draft: BookingDraft;
  existingBookings: Booking[];
  onUpdateDraft: (updater: (prev: BookingDraft) => BookingDraft) => void;
  onBack: () => void;
  onConfirmBooking: () => void;
}

export function BookingFlowScreen({
  draft,
  existingBookings,
  onUpdateDraft,
  onBack,
  onConfirmBooking,
}: BookingFlowScreenProps) {
  const salon = SALONS.find((s) => s.id === draft.salonId) || SALONS[0];
  const srv = SERVICES_TEMPLATE.find((x) => x.id === draft.serviceId) || SERVICES_TEMPLATE[0];
  const spec = SPECIALISTS.find((x) => x.id === draft.specialistId) || SPECIALISTS[0];
  const dates = ['سه‌شنبه ۱۸ آذر', 'چهارشنبه ۱۹ آذر', 'پنج‌شنبه ۲۰ آذر', 'شنبه ۲۲ آذر'];
  const times = ['۱۰:۳۰', '۱۳:۰۰', '۱۵:۳۰', '۱۷:۰۰', '۱۹:۰۰'];

  const handlePrev = () => {
    if (draft.step > 1) {
      onUpdateDraft((prev) => ({ ...prev, step: prev.step - 1 }));
    } else {
      onBack();
    }
  };

  const handleNext = () => {
    if (draft.step < 4) {
      onUpdateDraft((prev) => ({ ...prev, step: prev.step + 1 }));
    } else {
      onConfirmBooking();
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="مرحله قبل"
            className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface"
          >
            <MaterialIcon name="arrow_forward" className="text-[20px]" />
          </button>
          <h1 className="font-headline text-headline-sm text-on-surface truncate">
            رزرو نوبت — {salon.name}
          </h1>
          <span className="font-label text-label-md text-primary-light tabular-nums shrink-0">
            مرحله {faDigits(draft.step)} از ۴
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-200"
            style={{ width: `${(draft.step / 4) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-1 px-page-margin py-gutter-xl flex flex-col gap-gutter-lg max-w-xl mx-auto w-full">
        {draft.step === 1 && (
          <>
            <h2 className="font-headline text-headline-md text-on-surface">۱. انتخاب خدمت</h2>
            {SERVICES_TEMPLATE.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onUpdateDraft((prev) => ({ ...prev, serviceId: item.id }))}
                className={`w-full text-right bg-surface-container border ${
                  draft.serviceId === item.id ? 'border-primary' : 'border-outline-variant'
                } rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors`}
              >
                <div>
                  <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {faDigits(item.duration)} دقیقه
                  </span>
                </div>
                <span className="font-label text-label-md text-primary-light tabular-nums shrink-0">
                  {formatPrice(item.price)}
                </span>
              </button>
            ))}
          </>
        )}

        {draft.step === 2 && (
          <>
            <h2 className="font-headline text-headline-md text-on-surface">۲. انتخاب متخصص</h2>
            {SPECIALISTS.slice(0, 3).map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => onUpdateDraft((prev) => ({ ...prev, specialistId: sp.id }))}
                className={`w-full text-right bg-surface-container border ${
                  draft.specialistId === sp.id ? 'border-primary' : 'border-outline-variant'
                } rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md transition-colors`}
              >
                <div className="flex items-center gap-gutter-md">
                  <SafeImage
                    src={sp.img}
                    alt={sp.name}
                    className="w-12 h-12 rounded-full object-cover border border-primary"
                  />
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">{sp.name}</h3>
                    <span className="font-body text-body-sm text-primary-light tabular-nums">
                      {sp.role} • {faDigits(sp.rating)} ★
                    </span>
                  </div>
                </div>
                {draft.specialistId === sp.id && (
                  <MaterialIcon name="check_circle" className="text-primary" />
                )}
              </button>
            ))}
          </>
        )}

        {draft.step === 3 && (
          <>
            <h2 className="font-headline text-headline-md text-on-surface">
              ۳. انتخاب تاریخ شمسی و ساعت
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              {dates.map((dt) => (
                <button
                  key={dt}
                  type="button"
                  onClick={() => onUpdateDraft((prev) => ({ ...prev, date: dt }))}
                  className={`py-gutter-md px-gutter-sm rounded-lg font-label text-label-md transition-colors ${
                    draft.date === dt
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container border border-outline-variant text-on-surface'
                  }`}
                >
                  {dt}
                </button>
              ))}
            </div>

            <h3 className="font-headline text-headline-sm text-on-surface mt-gutter-md">
              ساعت‌های آزاد
            </h3>
            <div className="grid grid-cols-3 gap-gutter-sm">
              {times.map((tm) => {
                const taken = existingBookings.some(
                  (b) =>
                    b.status !== 'cancelled' &&
                    b.specialistId === draft.specialistId &&
                    b.date === draft.date &&
                    b.time === tm,
                );
                return (
                  <button
                    key={tm}
                    type="button"
                    disabled={taken}
                    onClick={() => onUpdateDraft((prev) => ({ ...prev, time: tm }))}
                    className={`py-gutter-sm rounded-md font-label text-label-md tabular-nums transition-colors ${
                      taken
                        ? 'bg-surface-container text-on-surface-variant opacity-40 line-through cursor-not-allowed'
                        : draft.time === tm
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container border border-outline-variant text-on-surface'
                    }`}
                  >
                    {tm}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {draft.step === 4 && (
          <>
            <div className="bg-surface-container border border-primary rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
              <MaterialIcon name="event_available" className="text-[36px] text-primary-light" />
              <h2 className="font-headline text-headline-md text-on-surface">
                خلاصه و تأیید نهایی رزرو
              </h2>
            </div>

            <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">سالن</span>
                <span className="font-title text-title-md">{salon.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">خدمت</span>
                <span className="font-title text-title-md">{srv.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">متخصص</span>
                <span className="font-title text-title-md">{spec.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">تاریخ و ساعت</span>
                <span className="font-title text-title-md tabular-nums">
                  {draft.date} • {draft.time}
                </span>
              </div>
              <div className="flex justify-between pt-gutter-md border-t border-outline-variant">
                <span className="font-title text-title-md">مبلغ</span>
                <span className="font-label text-label-lg text-primary-light tabular-nums">
                  {formatPrice(srv.price)}
                </span>
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="sticky bottom-0 z-30 bg-surface border-t border-outline-variant px-page-margin py-gutter-md">
        <div className="max-w-xl mx-auto">
          <button
            type="button"
            onClick={handleNext}
            className="w-full py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
          >
            {draft.step < 4 ? 'مرحله بعد' : 'تأیید و ثبت نهایی نوبت'}
          </button>
        </div>
      </footer>
    </div>
  );
}

interface MyBookingsScreenProps {
  bookings: Booking[];
  onRescheduleBooking: (id: string) => void;
  onCancelBooking: (id: string) => void;
}

export function MyBookingsScreen({
  bookings,
  onRescheduleBooking,
  onCancelBooking,
}: MyBookingsScreenProps) {
  const [tab, setTab] = useState<BookingTab>('upcoming');

  const list = bookings.filter((b) =>
    tab === 'upcoming' ? b.status === 'confirmed' || b.status === 'pending' : b.status === tab,
  );

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-md">
        <h1 className="font-headline text-headline-md text-on-surface">نوبت‌های من</h1>
        <div className="grid grid-cols-3 gap-gutter-xs bg-surface-container p-gutter-xs rounded-lg border border-outline-variant">
          {(
            [
              { k: 'upcoming', t: 'آینده' },
              { k: 'completed', t: 'تکمیل‌شده' },
              { k: 'cancelled', t: 'لغوشده' },
            ] as { k: BookingTab; t: string }[]
          ).map((x) => (
            <button
              key={x.k}
              type="button"
              onClick={() => setTab(x.k)}
              className={`py-gutter-xs rounded-md font-label text-label-md transition-colors ${
                tab === x.k ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
              }`}
            >
              {x.t}
            </button>
          ))}
        </div>
      </header>

      <main className="px-page-margin pt-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {list.length === 0 ? (
          <p className="text-on-surface-variant font-body text-body-md py-section text-center col-span-full">
            نوبتی در این بخش وجود ندارد.
          </p>
        ) : (
          list.map((b) => {
            const salon = SALONS.find((s) => s.id === b.salonId) || SALONS[0];
            const spec = SPECIALISTS.find((sp) => sp.id === b.specialistId) || SPECIALISTS[0];
            const statusClass =
              b.status === 'confirmed'
                ? 'bg-success/15 text-success'
                : b.status === 'pending'
                  ? 'bg-primary/15 text-primary-light'
                  : b.status === 'cancelled'
                    ? 'bg-error/15 text-error'
                    : 'bg-surface text-on-surface-variant';
            const statusText =
              b.status === 'confirmed'
                ? 'تأییدشده'
                : b.status === 'pending'
                  ? 'در انتظار تأیید'
                  : b.status === 'cancelled'
                    ? 'لغوشده'
                    : 'تکمیل‌شده';

            return (
              <article
                key={b.id}
                className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${statusClass}`}
                  >
                    {statusText}
                  </span>
                  <span className="font-label text-label-md text-primary-light tabular-nums">
                    کد: {faDigits(b.id)}
                  </span>
                </div>

                <div className="flex items-center gap-gutter-md">
                  <SafeImage
                    src={salon.img}
                    alt={salon.name}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <h2 className="font-title text-title-md text-on-surface">{salon.name}</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {b.serviceName} • {spec.name}
                    </p>
                    <p className="font-label text-label-md text-primary-light tabular-nums mt-gutter-xs">
                      {b.date} • {b.time}
                    </p>
                  </div>
                </div>

                {(b.status === 'confirmed' || b.status === 'pending') && (
                  <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => onRescheduleBooking(b.id)}
                      className="py-gutter-sm rounded-md bg-surface border border-outline text-on-surface font-label text-label-md hover:border-primary transition-colors"
                    >
                      تغییر زمان
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      className="py-gutter-sm rounded-md bg-surface border border-error/40 text-error font-label text-label-md hover:bg-error/10 transition-colors"
                    >
                      لغو نوبت
                    </button>
                  </div>
                )}
              </article>
            );
          })
        )}
      </main>
    </>
  );
}
