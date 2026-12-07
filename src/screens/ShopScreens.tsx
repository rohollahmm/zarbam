import { useState } from 'react';
import { ProductCard } from '../components/Cards';
import { MaterialIcon, SafeImage } from '../components/SafeImage';
import { PRODUCTS, STORES } from '../data/zarbamData';
import { CartItem, Product, RouteName } from '../types/zarbam';
import { faDigits, formatPrice } from '../utils/format';

interface ShopHomeScreenProps {
  cartCount: number;
  onNavigate: (route: RouteName, params?: Record<string, string>) => void;
  onAddToCart: (id: string) => void;
}

export function ShopHomeScreen({ cartCount, onNavigate, onAddToCart }: ShopHomeScreenProps) {
  const [selectedCat, setSelectedCat] = useState('همه');
  const cats = ['همه', 'مراقبت پوست', 'مراقبت مو', 'میکاپ', 'اصلاح آقایان'];
  const list = PRODUCTS.filter((p) => selectedCat === 'همه' || p.cat === selectedCat);

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-md text-on-surface">فروشگاه زَربام</h1>
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary hover:bg-primary-light font-label text-label-md transition-colors"
          >
            <MaterialIcon name="shopping_bag" className="text-[18px]" />
            <span className="tabular-nums">سبد خرید ({faDigits(cartCount)})</span>
          </button>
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

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-section">
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-on-surface">فروشگاه‌های منتخب</h2>
          <div className="flex md:grid md:grid-cols-3 gap-gutter-md overflow-x-auto no-scrollbar">
            {STORES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => onNavigate('store', { id: st.id })}
                className="w-60 md:w-full shrink-0 bg-surface-container border border-outline-variant hover:border-primary rounded-lg p-gutter-md flex items-center gap-gutter-md text-right transition-colors"
              >
                <SafeImage
                  src={st.img}
                  alt={st.name}
                  className="w-12 h-12 rounded-lg object-cover border border-primary shrink-0"
                />
                <div>
                  <h3 className="font-title text-title-md text-on-surface">{st.name}</h3>
                  <span className="font-body text-body-sm text-primary-light tabular-nums">
                    {faDigits(st.rating)} ★
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-on-surface tabular-nums">
            محصولات ({faDigits(list.length)} کالا)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
            {list.map((p) => (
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

interface StoreProfileScreenProps {
  storeId: string;
  onBack: () => void;
  onNavigate: (route: RouteName, params?: Record<string, string>) => void;
  onAddToCart: (id: string) => void;
}

export function StoreProfileScreen({
  storeId,
  onBack,
  onNavigate,
  onAddToCart,
}: StoreProfileScreenProps) {
  const st = STORES.find((x) => x.id === storeId) || STORES[0];
  const storeProducts = PRODUCTS.filter((p) => p.storeId === st.id);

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
          <h1 className="font-headline text-headline-sm text-on-surface">{st.name}</h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('cart')}
          aria-label="سبد خرید"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="shopping_bag" className="text-[20px]" />
        </button>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex items-center gap-gutter-md">
          <SafeImage
            src={st.img}
            alt={st.name}
            className="w-16 h-16 rounded-lg object-cover border border-primary shrink-0"
          />
          <div>
            <h2 className="font-title text-title-md text-on-surface">{st.name}</h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">{st.desc}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
          {storeProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onOpenProduct={(id) => onNavigate('product', { id })}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </main>
    </>
  );
}

interface ProductDetailsScreenProps {
  productId: string;
  onBack: () => void;
  onNavigate: (route: RouteName, params?: Record<string, string>) => void;
  onAddToCart: (id: string) => void;
}

export function ProductDetailsScreen({
  productId,
  onBack,
  onNavigate,
  onAddToCart,
}: ProductDetailsScreenProps) {
  const p = PRODUCTS.find((x) => x.id === productId) || PRODUCTS[0];
  const st = STORES.find((x) => x.id === p.storeId) || STORES[0];

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="بازگشت"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
        <span className="font-title text-title-md text-on-surface">جزئیات محصول</span>
        <button
          type="button"
          onClick={() => onNavigate('cart')}
          aria-label="سبد خرید"
          className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center"
        >
          <MaterialIcon name="shopping_bag" className="text-[20px]" />
        </button>
      </header>

      <main className="px-page-margin pt-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <div className="rounded-xl overflow-hidden border border-outline-variant aspect-square">
          <SafeImage src={p.img} alt={p.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div>
            <span className="font-label text-label-md text-primary-light">
              {p.brand} • {p.cat}
            </span>
            <h1 className="font-headline text-headline-md text-on-surface mt-gutter-xs">{p.name}</h1>
            <div className="flex items-center flex-wrap gap-gutter-md mt-gutter-sm">
              <span className="font-headline text-headline-sm text-primary-light tabular-nums">
                {formatPrice(p.price)}
              </span>
              {p.oldPrice > 0 && (
                <span className="font-body text-body-md text-on-surface-variant line-through tabular-nums">
                  {formatPrice(p.oldPrice)}
                </span>
              )}
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-success/15 text-success font-label text-label-sm tabular-nums">
                موجود ({faDigits(p.stock)} عدد)
              </span>
            </div>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-surface">مشخصات محصول</span>
            <span className="font-body text-body-md text-on-surface-variant tabular-nums">
              حجم / وزن: {p.vol} • امتیاز مشتریان: {faDigits(p.rating)} ★
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('store', { id: st.id })}
            className="bg-surface-container border border-outline-variant hover:border-primary rounded-xl p-gutter-lg flex items-center justify-between text-right transition-colors"
          >
            <div className="flex items-center gap-gutter-md">
              <SafeImage
                src={st.img}
                alt={st.name}
                className="w-12 h-12 rounded-lg object-cover border border-primary shrink-0"
              />
              <div>
                <h3 className="font-title text-title-md text-on-surface">{st.name}</h3>
                <span className="font-body text-body-sm text-primary-light">
                  مشاهده سایر محصولات فروشگاه
                </span>
              </div>
            </div>
            <MaterialIcon name="chevron_left" className="text-on-surface-variant" />
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(p.id)}
            className="w-full py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-colors"
          >
            <MaterialIcon name="shopping_bag" className="text-[20px]" />
            <span>افزودن به سبد خرید</span>
          </button>
        </div>
      </main>
    </>
  );
}

interface CartCheckoutScreenProps {
  cart: CartItem[];
  promoApplied: boolean;
  onBack: () => void;
  onNavigate: (route: RouteName) => void;
  onIncrementQty: (productId: string) => void;
  onDecrementQty: (productId: string) => void;
  onApplyPromo: (code: string) => void;
  onPlaceOrder: (total: number) => void;
}

export function CartCheckoutScreen({
  cart,
  promoApplied,
  onBack,
  onNavigate,
  onIncrementQty,
  onDecrementQty,
  onApplyPromo,
  onPlaceOrder,
}: CartCheckoutScreenProps) {
  const [promoInput, setPromoInput] = useState('');

  const grouped: Record<string, { product: Product; qty: number }[]> = {};
  cart.forEach((item) => {
    const p = PRODUCTS.find((x) => x.id === item.productId);
    if (!p) return;
    if (!grouped[p.storeId]) grouped[p.storeId] = [];
    grouped[p.storeId].push({ product: p, qty: item.qty });
  });

  const subtotal = cart.reduce((s, item) => {
    const p = PRODUCTS.find((x) => x.id === item.productId);
    return s + (p ? p.price * item.qty : 0);
  }, 0);

  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const vendorCount = Object.keys(grouped).length;
  const shipping = vendorCount * 65000;
  const total = Math.max(0, subtotal - discount + shipping);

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
          <h1 className="font-headline text-headline-sm text-on-surface">
            سبد خرید چندفروشندگی
          </h1>
        </div>
        <span className="font-label text-label-md text-primary-light tabular-nums">
          {faDigits(vendorCount)} فروشگاه
        </span>
      </header>

      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg max-w-2xl mx-auto w-full">
        {cart.length === 0 ? (
          <div className="py-section text-center flex flex-col items-center gap-gutter-md">
            <MaterialIcon name="shopping_bag" className="text-[42px] text-on-surface-variant" />
            <p className="font-body text-body-md text-on-surface-variant">
              سبد خرید شما خالی است.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg"
            >
              مشاهده محصولات
            </button>
          </div>
        ) : (
          <>
            {Object.entries(grouped).map(([stId, items]) => {
              const st = STORES.find((x) => x.id === stId) || STORES[0];
              return (
                <section
                  key={stId}
                  className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant">
                    <span className="font-title text-title-md text-on-surface">{st.name}</span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      ارسال: ۶۵,۰۰۰ تومان
                    </span>
                  </div>

                  {items.map(({ product: p, qty }) => (
                    <div key={p.id} className="flex items-center gap-gutter-md">
                      <SafeImage
                        src={p.img}
                        alt={p.name}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-title text-title-md text-on-surface truncate">
                          {p.name}
                        </h3>
                        <span className="font-label text-label-md text-primary-light tabular-nums">
                          {formatPrice(p.price * qty)}
                        </span>
                      </div>
                      <div className="flex items-center gap-gutter-xs bg-surface border border-outline rounded-md px-gutter-xs py-gutter-xs">
                        <button
                          type="button"
                          onClick={() => onIncrementQty(p.id)}
                          className="w-7 h-7 text-primary-light flex items-center justify-center"
                          aria-label="افزایش تعداد"
                        >
                          +
                        </button>
                        <span className="font-label text-label-md px-gutter-xs tabular-nums">
                          {faDigits(qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDecrementQty(p.id)}
                          className="w-7 h-7 text-on-surface-variant flex items-center justify-center"
                          aria-label="کاهش تعداد"
                        >
                          -
                        </button>
                      </div>
                    </div>
                  ))}
                </section>
              );
            })}

            <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex items-center gap-gutter-sm">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="کد تخفیف (مثلاً ZARBAM20)"
                className="flex-1 rounded-md bg-surface border border-outline px-gutter-md py-gutter-sm text-on-surface font-body text-body-md focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onApplyPromo(promoInput)}
                className="px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-md transition-colors"
              >
                اعمال
              </button>
            </div>

            <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">جمع کالاها</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">تخفیف (۲۰٪)</span>
                  <span className="text-success tabular-nums">{formatPrice(discount)}-</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-on-surface-variant">هزینه ارسال</span>
                <span className="tabular-nums">{formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between pt-gutter-sm border-t border-outline-variant font-title text-title-md">
                <span>مبلغ نهایی</span>
                <span className="text-primary-light tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onPlaceOrder(total)}
              className="w-full py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-lg transition-colors"
            >
              ثبت نهایی سفارش
            </button>
          </>
        )}
      </main>
    </>
  );
}
