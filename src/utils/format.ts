import heroLuxurySalonImg from '../assets/images/hero_luxury_salon_1796633101730.jpg';
import portfolioBalayageImg from '../assets/images/portfolio_balayage_1796633102687.jpg';
import portfolioBeardImg from '../assets/images/portfolio_beard_1796634503970.jpg';
import portfolioMakeupNailsImg from '../assets/images/portfolio_makeup_nails_1796633102825.jpg';
import portfolioNailsImg from '../assets/images/portfolio_nails_1796634502509.jpg';
import productBeardBalmImg from '../assets/images/product_beard_balm_1796634505055.jpg';
import productLipstickImg from '../assets/images/product_lipstick_1796634503267.jpg';
import productLuxuryBeautyImg from '../assets/images/product_luxury_beauty_1796633102839.jpg';
import salonMenKianImg from '../assets/images/salon_men_kian_1796633101715.jpg';
import salonWomenMahoorImg from '../assets/images/salon_women_mahoor_1796634504466.jpg';
import specialistAmirImg from '../assets/images/specialist_amir_1796634503775.jpg';
import specialistPortraitImg from '../assets/images/specialist_portrait_1796633102163.jpg';
import { AppState } from '../types/zarbam';

export const IMAGES = {
  heroLuxurySalon: heroLuxurySalonImg,
  salonWomenMahoor: salonWomenMahoorImg,
  salonMenKian: salonMenKianImg,
  specialistPortrait: specialistPortraitImg,
  specialistAmir: specialistAmirImg,
  portfolioBalayage: portfolioBalayageImg,
  portfolioMakeupNails: portfolioMakeupNailsImg,
  portfolioNails: portfolioNailsImg,
  portfolioBeard: portfolioBeardImg,
  productLuxuryBeauty: productLuxuryBeautyImg,
  productLipstick: productLipstickImg,
  productBeardBalm: productBeardBalmImg,
} as const;

export function faDigits(val: string | number): string {
  return String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export function formatPrice(num: number): string {
  return `${faDigits(Number(num).toLocaleString('en-US'))} تومان`;
}

const STORAGE_KEY = 'zarbam_prototype_state_v1';

export function safeReadStorage(): Partial<AppState> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<AppState>) : null;
  } catch {
    return null;
  }
}

export function safeWriteStorage(data: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}
