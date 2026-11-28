export type PageRoute =
  | 'home'
  | 'shop-catalog'
  | 'how-it-works'
  | 'hostel-delivery'
  | 'about-us'
  | 'store-locator'
  | 'contact';

export type DepartmentId =
  | 'all'
  | 'snacks-drinks'
  | 'instant-meals'
  | 'groceries'
  | 'personal-care'
  | 'household'
  | 'stationery'
  | 'accessories';

export interface Product {
  id: string;
  name: string;
  bnName: string;
  brand: string;
  department: Exclude<DepartmentId, 'all'>;
  categoryLabel: string;
  unit: string;
  price: number;
  mrp?: number;
  stock: number;
  shelf: string;
  shortCode: string;
  image: string;
  badge?: string;
  badgeVariant?: 'amber' | 'green' | 'alert' | 'neutral';
  tags: string[];
  fastDelivery: boolean;
  hotWaterReady?: boolean;
  isExpress?: boolean;
  isPopular?: boolean;
  description: string;
}

export interface Bundle {
  id: string;
  name: string;
  badgeLeft: string;
  badgeRight: string;
  itemsSummary: string;
  price: number;
  originalPrice: number;
  buttonLabel: string;
  icon: string;
  image: string;
}

export interface CartItem {
  id: string;
  name: string;
  bnName?: string;
  price: number;
  unit?: string;
  shelf?: string;
  image?: string;
  quantity: number;
  isBundle?: boolean;
}

export interface DepartmentInfo {
  id: Exclude<DepartmentId, 'all'>;
  name: string;
  catalogLabel: string;
  bnName: string;
  countLabel: string;
  icon: string;
  catalogIcon: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  bnName: string;
  etaMinutes: string;
  fee: number;
  minOrder: number;
  dropPoint: string;
  ridersOnline: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  bnName: string;
  address: string;
  hours: string;
  phone: string;
  status: 'OPEN' | '24/7 KIOSK';
  kiosksActive: number;
  walkDistance: string;
  chillers: string;
  highlights: string[];
}
