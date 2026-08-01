export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  badge?: string;
  image: string;
  secondaryImage?: string;
  gallery: string[];
  description: string;
  longDescription: string;
  features: string[];
  specs: {
    material: string;
    noiseLevel: string; // e.g. "< 35 dB (WhisperQuiet)"
    batteryLife: string; // e.g. "Up to 2.5 hours"
    waterproof: string; // e.g. "IPX7 Waterproof (100%)"
    modes: string; // e.g. "10 Vibe Modes + 3 Speeds"
    dimensions: string;
    charging: string; // e.g. "Magnetic USB-C"
    warranty: string;
  };
  colors: { name: string; hex: string; image?: string }[];
  vibrationPatterns?: string[];
  stockCount: number;
  tags: string[];
}

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  itemCount: number;
  image: string;
  badge?: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  productName: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  giftWrapped?: boolean;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  content: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'shipping' | 'privacy' | 'returns' | 'warranty' | 'care';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedProducts?: string[]; // IDs
}

export interface SiteCMSConfig {
  websiteName: string;
  logoText: string;
  faviconUrl: string;
  heroBadge: string;
  heroHeadline: string;
  heroHeadlineHighlight: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroBgImage: string;
  announcementBarText: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  copyrightText: string;
  metaTitle: string;
  metaDescription: string;
  googleAnalyticsId: string;
  facebookPixelId: string;
  socialLinks: {
    instagram: string;
    twitter: string;
    telegram: string;
    discord: string;
  };
  gateways: {
    stripe: boolean;
    paypal: boolean;
    razorpay: boolean;
    nowpayments: boolean;
    usdtTrc20: boolean;
  };
  shipping: {
    standardFee: number;
    freeThreshold: number;
    estimatedDeliveryDays: string;
    deliveryZones: string[];
  };
}

export interface AdminCategory {
  id: string;
  title: string;
  subtitle: string;
  itemCount: number;
  image: string;
  badge?: string;
  parentId?: string;
}

export interface AdminCoupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchase: number;
  expiryDate: string;
  usageLimit: number;
  timesUsed: number;
  isActive: boolean;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  totalOrders: number;
  lifetimeSpendUSD: number;
  status: 'Active' | 'VIP' | 'Banned';
  shippingAddresses: string[];
  notes?: string;
}

export interface AdminReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  productName: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  adminReply?: string;
}

export interface AdminMedia {
  id: string;
  name: string;
  url: string;
  sizeKb: number;
  folder: string;
  uploadDate: string;
}

export interface AdminActivityLog {
  id: string;
  timestamp: string;
  adminEmail: string;
  action: string;
  ipAddress: string;
  status: 'Success' | 'Warning' | 'Blocked';
}

