export type AudienceFilter = 'all' | 'women' | 'men';
export type SalonType = 'women' | 'men';
export type SortOption = 'nearest' | 'rating' | 'cheap';
export type SalonTab = 'services' | 'portfolio' | 'specialists' | 'reviews' | 'shop' | 'about';
export type BookingTab = 'upcoming' | 'completed' | 'cancelled';
export type BookingStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled';
export type OrderStatus = 'processing' | 'shipped' | 'delivered';

export type RouteName =
  | 'home'
  | 'search'
  | 'salon'
  | 'specialist'
  | 'portfolio'
  | 'booking'
  | 'bookings'
  | 'shop'
  | 'store'
  | 'product'
  | 'cart'
  | 'orders'
  | 'profile'
  | 'notifications'
  | 'favorites'
  | 'support'
  | 'settings'
  | 'auth';

export interface RouteEntry {
  name: RouteName;
  params?: Record<string, string>;
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
}

export interface Specialist {
  id: string;
  salonId: string;
  name: string;
  role: string;
  exp: number;
  rating: number;
  reviews: number;
  img: string;
  bio: string;
}

export interface Salon {
  id: string;
  name: string;
  type: SalonType;
  district: string;
  distKm: number;
  rating: number;
  reviews: number;
  minPrice: number;
  discount: number;
  img: string;
  phone: string;
  hours: string;
  desc: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  duration: number;
  price: number;
  type: 'women' | 'men' | 'both';
  desc: string;
  img: string;
}

export interface PortfolioItem {
  id: string;
  cat: string;
  title: string;
  specId: string;
  salonId: string;
  img: string;
}

export interface Store {
  id: string;
  name: string;
  rating: number;
  salonId: string;
  img: string;
  desc: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  cat: string;
  price: number;
  oldPrice: number;
  img: string;
  storeId: string;
  vol: string;
  rating: string;
  stock: number;
}

export interface CartItem {
  productId: string;
  qty: number;
}

export interface Booking {
  id: string;
  salonId: string;
  serviceName: string;
  specialistId: string;
  date: string;
  time: string;
  price: number;
  status: BookingStatus;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: CartItem[];
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  cat: string;
}

export interface AddressItem {
  id: string;
  title: string;
  full: string;
  postal: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  genderPref: AudienceFilter;
  loggedIn: boolean;
}

export interface AppState {
  user: UserProfile;
  location: string;
  favoritesSalons: string[];
  favoritesProducts: string[];
  cart: CartItem[];
  bookings: Booking[];
  orders: Order[];
  notifications: NotificationItem[];
  addresses: AddressItem[];
  promoApplied: boolean;
}

export interface BookingDraft {
  salonId: string;
  serviceId: string;
  specialistId: string;
  date: string;
  time: string;
  step: number;
}
