import { Product, Salon } from '../types/zarbam';
import { faDigits, formatPrice } from '../utils/format';
import { MaterialIcon, SafeImage } from './SafeImage';

interface SalonCardProps {
  salon: Salon;
  horizontal?: boolean;
  isFavorite: boolean;
  onOpenSalon: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function SalonCard({
  salon,
  horizontal = false,
  isFavorite,
  onOpenSalon,
  onToggleFavorite,
}: SalonCardProps) {
  return (
    <article
      className={`${
        horizontal ? 'w-72 shrink-0 md:w-full' : 'w-full'
      } bg-surface-container border border-outline-variant hover:border-primary rounded-lg overflow-hidden flex flex-col transition-colors`}
    >
      <div
        className="relative aspect-[16/10] overflow-hidden cursor-pointer"
        onClick={() => onOpenSalon(salon.id)}
      >
        <SafeImage src={salon.img} alt={salon.name} className="w-full h-full object-cover" />
        <span className="absolute top-gutter-md right-gutter-md px-gutter-md py-gutter-xs rounded-full bg-surface/90 border border-outline-variant font-label text-label-sm text-primary-light">
          {salon.type === 'women' ? 'سالن زنانه' : 'پیرایش مردانه'}
        </span>
        {salon.discount > 0 && (
          <span className="absolute bottom-gutter-md right-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
            {faDigits(salon.discount)}٪ تخفیف
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(salon.id);
          }}
          aria-label="علاقه‌مندی"
          className={`absolute top-gutter-md left-gutter-md w-9 h-9 rounded-full bg-surface/90 border border-outline-variant flex items-center justify-center transition-colors ${
            isFavorite ? 'text-primary-light' : 'text-on-surface'
          }`}
        >
          <MaterialIcon name="favorite" className="text-[18px]" filled={isFavorite} />
        </button>
      </div>

      <div
        className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between cursor-pointer"
        onClick={() => onOpenSalon(salon.id)}
      >
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="min-w-0">
            <h3 className="font-title text-title-md text-on-surface truncate">{salon.name}</h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs tabular-nums">
              {salon.district} • {faDigits(salon.distKm)} کیلومتر
            </p>
          </div>
          <div className="flex items-center gap-gutter-xs text-primary-light shrink-0">
            <MaterialIcon name="star" className="text-[16px]" filled />
            <span className="font-label text-label-md tabular-nums">{faDigits(salon.rating)}</span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              ({faDigits(salon.reviews)})
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
          <span className="font-label text-label-md text-primary-light tabular-nums">
            از {formatPrice(salon.minPrice)}
          </span>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-surface border border-outline-variant font-label text-label-sm text-success">
            رزرو آنلاین
          </span>
        </div>
      </div>
    </article>
  );
}

interface ProductCardProps {
  product: Product;
  onOpenProduct: (id: string) => void;
  onAddToCart: (id: string) => void;
}

export function ProductCard({ product, onOpenProduct, onAddToCart }: ProductCardProps) {
  return (
    <article className="bg-surface-container border border-outline-variant hover:border-primary/60 rounded-lg overflow-hidden flex flex-col justify-between transition-colors">
      <div
        className="relative aspect-square overflow-hidden cursor-pointer"
        onClick={() => onOpenProduct(product.id)}
      >
        <SafeImage src={product.img} alt={product.name} className="w-full h-full object-cover" />
        {product.oldPrice > 0 && (
          <span className="absolute top-gutter-sm right-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
            تخفیف ویژه
          </span>
        )}
      </div>

      <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between">
        <div className="cursor-pointer" onClick={() => onOpenProduct(product.id)}>
          <span className="font-body text-body-sm text-on-surface-variant block truncate">
            {product.brand} • {product.cat}
          </span>
          <h3 className="font-title text-title-md text-on-surface mt-gutter-xs line-clamp-2">
            {product.name}
          </h3>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-lg text-primary-light tabular-nums">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice > 0 && (
              <span className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="w-full py-gutter-sm rounded-md bg-primary text-on-primary hover:bg-primary-light font-label text-label-md inline-flex items-center justify-center gap-gutter-xs transition-colors"
          >
            <MaterialIcon name="add_shopping_cart" className="text-[16px]" />
            <span>افزودن به سبد</span>
          </button>
        </div>
      </div>
    </article>
  );
}
