import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Zap,
  Sparkles,
  Settings,
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Truck,
  Building2,
  Save,
  RotateCcw,
  Copy,
  Check,
  ShieldCheck,
  Globe,
  Tag,
  Key,
  Wallet,
  ExternalLink,
  Filter,
  Eye,
  Lock,
  LogOut,
  FileText,
  Users,
  Percent,
  Image as ImageIcon,
  AlertTriangle,
  Download,
  RefreshCw,
  Layers,
  Sliders,
  MessageSquare,
  ShieldAlert,
  CheckSquare,
  Printer,
  Upload,
  BarChart3,
  Mail,
  Smartphone,
  MapPin,
  Share2,
  HelpCircle,
  Clock,
  UserX,
  UserCheck
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  Product,
  SiteCMSConfig,
  AdminCategory,
  AdminCoupon,
  AdminCustomer,
  AdminReview,
  AdminMedia,
  AdminActivityLog
} from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';

export interface NOWPaymentsConfig {
  apiKey: string;
  ipnSecret: string;
  payoutWalletUSDT: string;
  network: string;
  autoSettleUSDT: boolean;
  minDepositUSD: number;
}

export interface StoreCRMOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  date: string;
  totalUSD: number;
  paymentMethod: 'NOWPayments Credit Card' | 'NOWPayments USDT Crypto' | 'Stripe' | 'PayPal';
  status: 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled';
  trackingAWB: string;
  carrier: string;
  stealthLabel: string;
  items: Array<{
    name: string;
    price: number;
    color: string;
    quantity: number;
  }>;
}

interface AdminCRMModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onUpdateProducts: (updatedProducts: Product[]) => void;
  announcementText: string;
  onUpdateAnnouncement: (text: string) => void;
  categoriesList?: AdminCategory[];
  onUpdateCategories?: (categories: AdminCategory[]) => void;
  cmsConfig?: SiteCMSConfig;
  onUpdateCmsConfig?: (config: SiteCMSConfig) => void;
  reviews?: AdminReview[];
  onUpdateReviews?: (reviews: AdminReview[]) => void;
  coupons?: AdminCoupon[];
  onUpdateCoupons?: (coupons: AdminCoupon[]) => void;
  orders?: StoreCRMOrder[];
  onUpdateOrders?: (orders: StoreCRMOrder[]) => void;
}

const DEFAULT_NOWPAYMENTS_CONFIG: NOWPaymentsConfig = {
  apiKey: 'NP_LIVE_m8912478a0bc912f7188',
  ipnSecret: 'IPN_SEC_98124019284019284',
  payoutWalletUSDT: 'TKh9v8Xq3B4Z1a5LmN7P2y4R6sT8w0V9xY',
  network: 'TRC20 (TRON)',
  autoSettleUSDT: true,
  minDepositUSD: 10
};

const DEFAULT_CMS_CONFIG: SiteCMSConfig = {
  websiteName: 'AURA Personal Wellness',
  logoText: 'AURA',
  faviconUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=120&q=80',
  heroBadge: 'Redefining Adult Personal Wellness',
  heroHeadline: 'Elevate Intimacy.',
  heroHeadlineHighlight: 'Reimagine Pleasure.',
  heroSubtitle: 'Sculptural design meets medical-grade silicone and ultra-silent SonicPulse™ acoustics. Engineered with Scandinavian precision for those who appreciate discretion and performance.',
  heroCtaText: 'Shop Collection',
  heroBgImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200',
  announcementBarText: 'Complimentary Stealth Express Delivery on orders over $90',
  contactEmail: 'concierge@aurawellness.com',
  contactPhone: '+1 (800) 884-AURA',
  address: 'Hamngatan 15, 111 47 Stockholm, Sweden',
  copyrightText: '© 2026 AURA Intimacy & Personal Wellness. All Rights Reserved.',
  metaTitle: 'AURA | Ultra-Premium Adult Personal Wellness & Intimacy',
  metaDescription: 'Discover sculptural ergonomic massagers, botanical intimacy oils, and stealth couples technology.',
  googleAnalyticsId: 'G-9841283940',
  facebookPixelId: 'FB-8810293849',
  socialLinks: {
    instagram: 'https://instagram.com/aurawellness',
    twitter: 'https://x.com/aurawellness',
    telegram: 'https://t.me/auraprive',
    discord: 'https://discord.gg/aurawellness'
  },
  gateways: {
    stripe: true,
    paypal: true,
    razorpay: false,
    nowpayments: true,
    usdtTrc20: true
  },
  shipping: {
    standardFee: 12,
    freeThreshold: 90,
    estimatedDeliveryDays: '2-4 Business Days',
    deliveryZones: ['North America', 'European Union', 'United Kingdom', 'Asia Pacific', 'Australia']
  }
};

const INITIAL_MOCK_ORDERS: StoreCRMOrder[] = [
  {
    id: 'AU-98214-US',
    customerName: 'Marcus Vance',
    customerEmail: 'marcus.v@gmail.com',
    customerPhone: '+1 (555) 019-2834',
    address: '742 Evergreen Terrace, Springfield, OR 97477, USA',
    date: '2026-07-29 14:22',
    totalUSD: 65.44,
    paymentMethod: 'NOWPayments Credit Card',
    status: 'In Transit',
    trackingAWB: 'SR-8841920-US',
    carrier: 'Shiprocket Express',
    stealthLabel: 'Precision Silicone Body Module',
    items: [
      { name: '12 Inch Dual Density Huge Silicone Dildo', price: 35.45, color: 'Flesh Pink', quantity: 1 },
      { name: 'Male Massager Toys for Men Thrusting Male Stroker', price: 29.99, color: 'Stealth Black', quantity: 1 }
    ]
  },
  {
    id: 'AU-33419-EX',
    customerName: 'Elena Rostova',
    customerEmail: 'elena.rostova@icloud.com',
    customerPhone: '+1 (555) 482-9901',
    address: '1048 Ocean Avenue, Apt 4B, Santa Monica, CA 90403, USA',
    date: '2026-07-25 09:15',
    totalUSD: 35.45,
    paymentMethod: 'NOWPayments USDT Crypto',
    status: 'Delivered',
    trackingAWB: 'SR-1104829-US',
    carrier: 'Shiprocket Express',
    stealthLabel: 'AURA 360 Thermal Personal Unit',
    items: [
      { name: '12 Inch Dual Density Huge Silicone Dildo', price: 35.45, color: 'Midnight Black', quantity: 1 }
    ]
  },
  {
    id: 'AU-11028-DL',
    customerName: 'David K.',
    customerEmail: 'dk.privacy@proton.me',
    customerPhone: '+1 (555) 881-2290',
    address: '320 S Boston Ave, Suite 800, Tulsa, OK 74103, USA',
    date: '2026-07-20 18:40',
    totalUSD: 29.99,
    paymentMethod: 'NOWPayments Credit Card',
    status: 'Delivered',
    trackingAWB: 'SR-9920184-US',
    carrier: 'Shiprocket Express',
    stealthLabel: 'Dual Silent Sonic Module',
    items: [
      { name: 'Male Massager Toys for Men Thrusting Male Stroker', price: 29.99, color: 'Cyber Amethyst', quantity: 1 }
    ]
  },
  {
    id: 'AU-77182-NY',
    customerName: 'Sophia Chen',
    customerEmail: 'sophia.c@design.io',
    customerPhone: '+1 (555) 332-1100',
    address: '450 W 42nd St, New York, NY 10036, USA',
    date: '2026-07-31 11:05',
    totalUSD: 149.00,
    paymentMethod: 'Stripe',
    status: 'Processing',
    trackingAWB: 'SR-7739102-US',
    carrier: 'Shiprocket Express',
    stealthLabel: 'AURA Intimacy Design Reserve',
    items: [
      { name: 'AURA Eclipse Dual Ergonomic Wand', price: 149.00, color: 'Obsidian Black', quantity: 1 }
    ]
  }
];

const INITIAL_COUPONS: AdminCoupon[] = [
  {
    id: 'c1',
    code: 'AURA15',
    discountType: 'fixed',
    discountValue: 15,
    minPurchase: 50,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    timesUsed: 142,
    isActive: true
  },
  {
    id: 'c2',
    code: 'STEALTH20',
    discountType: 'percentage',
    discountValue: 20,
    minPurchase: 100,
    expiryDate: '2026-11-30',
    usageLimit: 200,
    timesUsed: 89,
    isActive: true
  }
];

const INITIAL_CUSTOMERS: AdminCustomer[] = [
  {
    id: 'cust-1',
    name: 'Marcus Vance',
    email: 'marcus.v@gmail.com',
    phone: '+1 (555) 019-2834',
    joinDate: '2026-01-14',
    totalOrders: 4,
    lifetimeSpendUSD: 284.50,
    status: 'VIP',
    shippingAddresses: ['742 Evergreen Terrace, Springfield, OR 97477, USA'],
    notes: 'Prefers express stealth shipping with plain box packaging.'
  },
  {
    id: 'cust-2',
    name: 'Elena Rostova',
    email: 'elena.rostova@icloud.com',
    phone: '+1 (555) 482-9901',
    joinDate: '2026-03-22',
    totalOrders: 2,
    lifetimeSpendUSD: 165.90,
    status: 'Active',
    shippingAddresses: ['1048 Ocean Avenue, Apt 4B, Santa Monica, CA 90403, USA']
  },
  {
    id: 'cust-3',
    name: 'David K.',
    email: 'dk.privacy@proton.me',
    phone: '+1 (555) 881-2290',
    joinDate: '2026-05-10',
    totalOrders: 1,
    lifetimeSpendUSD: 29.99,
    status: 'Active',
    shippingAddresses: ['320 S Boston Ave, Suite 800, Tulsa, OK 74103, USA']
  }
];

const INITIAL_REVIEWS: AdminReview[] = [
  {
    id: 'rev-1',
    author: 'Victoria M.',
    location: 'London, UK',
    rating: 5,
    date: '2026-07-28',
    title: 'An absolute masterpiece in ergonomics',
    comment: 'The whisper-quiet acoustics and silky texture are unlike anything on the market. Truly museum quality.',
    verifiedBuyer: true,
    productName: 'AURA Eclipse Dual Ergonomic Wand',
    status: 'Approved',
    adminReply: 'Thank you Victoria! We take great pride in Scandinavian craftsmanship.'
  },
  {
    id: 'rev-2',
    author: 'Alex & Jordan',
    location: 'Berlin, Germany',
    rating: 5,
    date: '2026-07-22',
    title: 'Transformative couples device',
    comment: 'The thermal heating and synchronized vibration patterns brought our intimacy to a whole new level.',
    verifiedBuyer: true,
    productName: 'Male Massager Toys for Men Thrusting Male Stroker',
    status: 'Approved'
  }
];

const INITIAL_MEDIA: AdminMedia[] = [
  {
    id: 'med-1',
    name: 'AURA Hero Luxury Banner',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200',
    sizeKb: 340,
    folder: 'Banners',
    uploadDate: '2026-07-01'
  },
  {
    id: 'med-2',
    name: 'Obsidian Reserve Dildo Product',
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    sizeKb: 210,
    folder: 'Products',
    uploadDate: '2026-07-05'
  }
];

const INITIAL_ACTIVITY_LOGS: AdminActivityLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-01 04:20:15',
    adminEmail: 'admin@aura.com',
    action: 'Logged in successfully (JWT Auth Session)',
    ipAddress: '192.168.1.102',
    status: 'Success'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-01 04:22:40',
    adminEmail: 'admin@aura.com',
    action: 'Updated Product Stock: 12 Inch Dual Density Dildo',
    ipAddress: '192.168.1.102',
    status: 'Success'
  }
];

const SALES_GRAPH_DATA = [
  { day: 'Mon', revenue: 420, orders: 4 },
  { day: 'Tue', revenue: 680, orders: 7 },
  { day: 'Wed', revenue: 950, orders: 9 },
  { day: 'Thu', revenue: 1120, orders: 11 },
  { day: 'Fri', revenue: 1450, orders: 14 },
  { day: 'Sat', revenue: 1890, orders: 18 },
  { day: 'Sun', revenue: 2340, orders: 22 }
];

const CATEGORY_DISTRIBUTION = [
  { name: 'Personal Wellness', sales: 42 },
  { name: 'Male Strokers', sales: 31 },
  { name: 'Couples Intimacy', sales: 18 },
  { name: 'Botanicals & Oils', sales: 9 }
];

const GATEWAY_SPLIT_DATA = [
  { name: 'USDT Crypto', value: 45, color: '#10B981' },
  { name: 'Credit Card', value: 38, color: '#F59E0B' },
  { name: 'PayPal', value: 17, color: '#8B5CF6' }
];

export const AdminCRMModal: React.FC<AdminCRMModalProps> = ({
  isOpen,
  onClose,
  products,
  onUpdateProducts,
  announcementText,
  onUpdateAnnouncement,
  onUpdateCategories,
  onUpdateCmsConfig,
  onUpdateReviews,
  onUpdateCoupons,
  onUpdateOrders
}) => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('aura_admin_authed') === 'true';
  });
  const [adminEmailInput, setAdminEmailInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [twoFactorCodeInput, setTwoFactorCodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);

  // Tab State
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'products'
    | 'categories'
    | 'homepage_cms'
    | 'media'
    | 'orders'
    | 'customers'
    | 'coupons'
    | 'inventory'
    | 'reviews'
    | 'settings'
    | 'gateways'
    | 'shipping'
    | 'security'
  >('overview');

  // NOWPayments Config State
  const [nowConfig, setNowConfig] = useState<NOWPaymentsConfig>(() => {
    const saved = localStorage.getItem('aura_nowpayments_config');
    return saved ? JSON.parse(saved) : DEFAULT_NOWPAYMENTS_CONFIG;
  });

  // CMS Config State
  const [cmsConfig, setCmsConfig] = useState<SiteCMSConfig>(() => {
    const saved = localStorage.getItem('aura_site_cms_config');
    return saved ? JSON.parse(saved) : DEFAULT_CMS_CONFIG;
  });

  // Categories State
  const [categoriesList, setCategoriesList] = useState<AdminCategory[]>(() => {
    const saved = localStorage.getItem('aura_categories');
    return saved ? JSON.parse(saved) : CATEGORIES;
  });

  // Orders State
  const [orders, setOrders] = useState<StoreCRMOrder[]>(() => {
    const saved = localStorage.getItem('aura_crm_orders');
    return saved ? JSON.parse(saved) : INITIAL_MOCK_ORDERS;
  });

  // Coupons State
  const [coupons, setCoupons] = useState<AdminCoupon[]>(() => {
    const saved = localStorage.getItem('aura_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  // Customers State
  const [customers, setCustomers] = useState<AdminCustomer[]>(() => {
    const saved = localStorage.getItem('aura_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  // Reviews State
  const [reviews, setReviews] = useState<AdminReview[]>(() => {
    const saved = localStorage.getItem('aura_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Media Library State
  const [mediaList, setMediaList] = useState<AdminMedia[]>(() => {
    const saved = localStorage.getItem('aura_media_list');
    return saved ? JSON.parse(saved) : INITIAL_MEDIA;
  });

  // Activity Logs
  const [activityLogs, setActivityLogs] = useState<AdminActivityLog[]>(() => {
    const saved = localStorage.getItem('aura_activity_logs');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
  });

  // Search and Filter States
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'All' | 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled'>('All');
  const [customerSearch, setCustomerSearch] = useState('');
  const [mediaSearch, setMediaSearch] = useState('');

  // Editing Modals State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNewProduct, setIsAddingNewProduct] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [categoryForm, setCategoryForm] = useState<{
    title: string;
    subtitle: string;
    image: string;
    badge: string;
    itemCount: number;
  }>({
    title: '',
    subtitle: '',
    image: '',
    badge: '',
    itemCount: 0
  });
  const [editingCoupon, setEditingCoupon] = useState<AdminCoupon | null>(null);
  const [isAddingCoupon, setIsAddingCoupon] = useState(false);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<StoreCRMOrder | null>(null);
  const [selectedCustomerDetail, setSelectedCustomerDetail] = useState<AdminCustomer | null>(null);

  // Media Upload State
  const mediaFileInputRef = useRef<HTMLInputElement>(null);
  const [isUploadMediaOpen, setIsUploadMediaOpen] = useState(false);
  const [newMediaUrlInput, setNewMediaUrlInput] = useState('');
  const [newMediaNameInput, setNewMediaNameInput] = useState('');
  const [newMediaFolder, setNewMediaFolder] = useState('Uploads');
  const [mediaDragActive, setMediaDragActive] = useState(false);

  // File upload reader function
  const handleProcessMediaFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    let processedCount = 0;
    const newItems: AdminMedia[] = [];

    fileArray.forEach(file => {
      if (!file.type.startsWith('image/')) {
        triggerToast(`Skipped ${file.name}: only image files are supported.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const resultUrl = e.target?.result as string;
        if (resultUrl) {
          const item: AdminMedia = {
            id: `med-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            name: file.name.replace(/\.[^/.]+$/, ''),
            url: resultUrl,
            sizeKb: Math.round(file.size / 1024) || 150,
            folder: newMediaFolder || 'Uploads',
            uploadDate: new Date().toISOString().split('T')[0]
          };
          newItems.push(item);
        }
        processedCount++;
        if (processedCount === fileArray.length) {
          if (newItems.length > 0) {
            setMediaList(prev => [...newItems, ...prev]);
            triggerToast(`Successfully uploaded ${newItems.length} image asset(s).`);
            setIsUploadMediaOpen(false);
            setNewMediaUrlInput('');
            setNewMediaNameInput('');
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddMediaByUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaUrlInput.trim()) return;
    const newMedia: AdminMedia = {
      id: `med-${Date.now()}`,
      name: newMediaNameInput.trim() || `Media Asset ${mediaList.length + 1}`,
      url: newMediaUrlInput.trim(),
      sizeKb: 250,
      folder: newMediaFolder || 'Uploads',
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setMediaList(prev => [newMedia, ...prev]);
    triggerToast('New media asset added to library.');
    setIsUploadMediaOpen(false);
    setNewMediaUrlInput('');
    setNewMediaNameInput('');
  };

  const handleDeleteMedia = (id: string) => {
    if (confirm('Delete this media asset from library?')) {
      setMediaList(prev => prev.filter(m => m.id !== id));
      triggerToast('Media asset removed.');
    }
  };

  // Category Actions
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.title.trim()) return;

    if (editingCategory) {
      const updated = categoriesList.map(c =>
        c.id === editingCategory.id
          ? {
              ...c,
              title: categoryForm.title.trim(),
              subtitle: categoryForm.subtitle.trim(),
              image: categoryForm.image.trim() || 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
              badge: categoryForm.badge.trim() || undefined,
              itemCount: Number(categoryForm.itemCount) || 0
            }
          : c
      );
      setCategoriesList(updated);
      triggerToast(`Category "${categoryForm.title}" updated successfully.`);
    } else {
      const newCat: AdminCategory = {
        id: `cat-${Date.now()}`,
        title: categoryForm.title.trim(),
        subtitle: categoryForm.subtitle.trim() || 'Curated luxury collection',
        image: categoryForm.image.trim() || 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
        badge: categoryForm.badge.trim() || undefined,
        itemCount: Number(categoryForm.itemCount) || 0
      };
      setCategoriesList(prev => [...prev, newCat]);
      triggerToast(`New category "${newCat.title}" created successfully.`);
    }
    setIsAddingCategory(false);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategoriesList(prev => prev.filter(c => c.id !== id));
      triggerToast('Category deleted.');
    }
  };

  // Success Notification Toast
  const [successMsg, setSuccessMsg] = useState('');
  const triggerToast = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  // Product Form State
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    subtitle: '',
    category: 'personal-wellness',
    categoryLabel: 'Personal Wellness',
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.9,
    reviewCount: 24,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    gallery: [],
    description: '',
    longDescription: '',
    stockCount: 50,
    tags: ['Stealth', 'SonicPulse', 'Luxury'],
    colors: [{ name: 'Obsidian Black', hex: '#111115' }],
    features: ['Medical Grade Silicone', 'WhisperQuiet Acoustics < 35dB', '10 Vibration Modes'],
    specs: {
      material: '100% Medical Grade Liquid Silicone',
      noiseLevel: '< 35 dB (WhisperQuiet)',
      batteryLife: 'Up to 2.5 hours continuous',
      waterproof: 'IPX7 Waterproof (100% Submersible)',
      modes: '10 Vibe Modes + 3 Speeds',
      dimensions: '210mm x 38mm',
      charging: 'Magnetic USB-C Fast Charge',
      warranty: '2-Year Full Replacement Guarantee'
    }
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('aura_nowpayments_config', JSON.stringify(nowConfig));
  }, [nowConfig]);

  useEffect(() => {
    localStorage.setItem('aura_site_cms_config', JSON.stringify(cmsConfig));
    if (onUpdateCmsConfig) onUpdateCmsConfig(cmsConfig);
  }, [cmsConfig, onUpdateCmsConfig]);

  useEffect(() => {
    localStorage.setItem('aura_crm_orders', JSON.stringify(orders));
    if (onUpdateOrders) onUpdateOrders(orders);
  }, [orders, onUpdateOrders]);

  useEffect(() => {
    localStorage.setItem('aura_categories', JSON.stringify(categoriesList));
    if (onUpdateCategories) onUpdateCategories(categoriesList);
  }, [categoriesList, onUpdateCategories]);

  useEffect(() => {
    localStorage.setItem('aura_coupons', JSON.stringify(coupons));
    if (onUpdateCoupons) onUpdateCoupons(coupons);
  }, [coupons, onUpdateCoupons]);

  useEffect(() => {
    localStorage.setItem('aura_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('aura_reviews', JSON.stringify(reviews));
    if (onUpdateReviews) onUpdateReviews(reviews);
  }, [reviews, onUpdateReviews]);

  useEffect(() => {
    localStorage.setItem('aura_media_list', JSON.stringify(mediaList));
  }, [mediaList]);

  useEffect(() => {
    localStorage.setItem('aura_activity_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  // Auth Handler
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const email = adminEmailInput.trim().toLowerCase();
    const pass = adminPassInput.trim();
    if (email === 'retailaura5@gmail.com' && pass === 'Smile@100') {
      setIsAuthenticated(true);
      localStorage.setItem('aura_admin_authed', 'true');
      setAuthError('');
      triggerToast('Security clearance granted. Welcome to AURA Admin CRM.');

      // Append Activity Log
      const newLog: AdminActivityLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        adminEmail: adminEmailInput,
        action: 'Admin Authentication Passed (JWT Token Issued)',
        ipAddress: '192.168.1.102',
        status: 'Success'
      };
      setActivityLogs(prev => [newLog, ...prev]);
    } else {
      setAuthError('Invalid administrator credentials. Access blocked.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('aura_admin_authed');
    triggerToast('Logged out of Admin Portal.');
  };

  // Total Metrics Calculations
  const totalRevenue = orders.reduce((acc, curr) => acc + (curr.status !== 'Cancelled' ? curr.totalUSD : 0), 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'Processing').length;
  const completedOrdersCount = orders.filter(o => o.status === 'Delivered').length;
  const lowStockProducts = products.filter(p => p.stockCount < 10);

  // Product Actions
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.name.trim()) {
      triggerToast('Please enter a product title.');
      return;
    }

    const priceNum = typeof productForm.price === 'number'
      ? productForm.price
      : parseFloat(productForm.price as any) || 0;

    const origPriceNum = productForm.originalPrice
      ? (typeof productForm.originalPrice === 'number' ? productForm.originalPrice : parseFloat(productForm.originalPrice as any))
      : undefined;

    const catId = productForm.category || 'personal-wellness';
    const catMatch = categoriesList.find(c => c.id === catId || c.title.toLowerCase() === catId.toLowerCase());
    const catLabel = catMatch ? catMatch.title : (productForm.categoryLabel || 'Personal Wellness');

    const updatedProductData: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: productForm.name.trim(),
      subtitle: productForm.subtitle?.trim() || 'Luxury Personal Care',
      category: catId,
      categoryLabel: catLabel,
      price: priceNum,
      originalPrice: origPriceNum,
      stockCount: Number(productForm.stockCount) ?? 50,
      badge: productForm.badge?.trim() || undefined,
      rating: editingProduct?.rating || 5.0,
      reviewCount: editingProduct?.reviewCount || 1,
      image: productForm.image?.trim() || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
      gallery: productForm.image?.trim() ? [productForm.image.trim()] : (editingProduct?.gallery || ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80']),
      description: productForm.description?.trim() || 'Premium design with medical grade silicone and whisper quiet acoustics.',
      longDescription: productForm.longDescription?.trim() || productForm.description?.trim() || 'Engineered with Scandinavian precision for maximum satisfaction.',
      tags: productForm.tags || ['Stealth', 'Luxury', 'SonicPulse'],
      colors: productForm.colors && productForm.colors.length > 0 ? productForm.colors : [{ name: 'Obsidian Black', hex: '#111115' }],
      features: productForm.features || ['Medical Grade Silicone', 'WhisperQuiet Acoustics < 35dB', '10 Vibration Modes'],
      specs: productForm.specs || {
        material: '100% Medical Grade Liquid Silicone',
        noiseLevel: '< 35 dB (WhisperQuiet)',
        batteryLife: 'Up to 2.5 hours continuous',
        waterproof: 'IPX7 Waterproof',
        modes: '10 Vibe Modes',
        dimensions: '210mm x 38mm',
        charging: 'Magnetic USB-C Fast Charge',
        warranty: '2-Year Replacement Guarantee'
      }
    };

    if (editingProduct) {
      const updated = products.map(p => (p.id === editingProduct.id ? updatedProductData : p));
      onUpdateProducts(updated);
      triggerToast(`Product "${updatedProductData.name}" updated successfully.`);
    } else {
      const updated = [updatedProductData, ...products];
      onUpdateProducts(updated);
      triggerToast(`New product "${updatedProductData.name}" added to catalog.`);
    }

    setEditingProduct(null);
    setIsAddingNewProduct(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product from the store catalog?')) {
      const updated = products.filter(p => p.id !== id);
      onUpdateProducts(updated);
      triggerToast('Product deleted from database.');
    }
  };

  // Order Status Updater
  const handleUpdateOrderStatus = (orderId: string, status: StoreCRMOrder['status']) => {
    const updated = orders.map(o => (o.id === orderId ? { ...o, status } : o));
    setOrders(updated);
    triggerToast(`Order ${orderId} status changed to "${status}".`);
  };

  // Export Orders to CSV
  const handleExportOrdersCSV = () => {
    const headers = ['Order ID', 'Customer', 'Email', 'Phone', 'Date', 'Total USD', 'Payment Method', 'Status', 'Tracking AWB'];
    const rows = orders.map(o => [
      o.id,
      `"${o.customerName}"`,
      o.customerEmail,
      o.customerPhone,
      o.date,
      o.totalUSD,
      o.paymentMethod,
      o.status,
      o.trackingAWB
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `AURA_Store_Orders_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Orders exported to CSV.');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          className="relative w-full max-w-7xl h-[92vh] max-h-[920px] bg-[#09090E] border border-amber-400/30 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto text-white flex flex-col md:flex-row"
        >
          {/* LOGIN SCREEN IF NOT AUTHENTICATED */}
          {!isAuthenticated ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-gradient-to-br from-[#0B0B10] via-[#08080C] to-black text-center">
              <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

              <div className="relative z-10 max-w-md w-full space-y-6">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400/20 to-purple-500/20 border border-amber-400/40 flex items-center justify-center shadow-xl">
                  <ShieldCheck className="w-8 h-8 text-amber-400" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white uppercase font-sans">
                    AURA Administrator Portal
                  </h2>
                  <p className="text-xs text-neutral-400 mt-1">
                    Secure JWT Encrypted Gateway • Protected Store Management
                  </p>
                </div>

                {authError && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-mono flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter admin email"
                      value={adminEmailInput}
                      onChange={e => setAdminEmailInput(e.target.value)}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={adminPassInput}
                      onChange={e => setAdminPassInput(e.target.value)}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                      2FA Verification Code (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 884920"
                      value={twoFactorCodeInput}
                      onChange={e => setTwoFactorCodeInput(e.target.value)}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>


                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-400/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" /> Sign In to Admin CRM
                  </button>
                </form>

                <div className="flex items-center justify-between text-xs text-neutral-400 pt-2 border-t border-white/10">
                  <button
                    onClick={() => setShowForgotPassword(!showForgotPassword)}
                    className="text-amber-400 hover:underline font-mono text-[11px] cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                  <button onClick={onClose} className="text-neutral-400 hover:text-white cursor-pointer">
                    Exit Modal
                  </button>
                </div>

                {showForgotPassword && (
                  <div className="p-3 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-neutral-300 space-y-2 text-left">
                    <p>Enter your admin email to receive a password recovery token:</p>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        placeholder="Enter admin email"
                        className="flex-1 bg-black/40 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white font-mono"
                      />
                      <button
                        onClick={() => {
                          setResetEmailSent(true);
                          setTimeout(() => setResetEmailSent(false), 3000);
                        }}
                        className="px-3 py-1 bg-amber-400 text-black font-bold rounded-lg text-xs cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                    {resetEmailSent && <p className="text-emerald-400 text-[10px] font-mono">✅ Password reset token sent to retailaura5@gmail.com.</p>}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* SIDEBAR NAVIGATION */}
              <aside className="w-full md:w-64 shrink-0 bg-[#050508] border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between p-3 sm:p-4 overflow-y-auto">
                <div className="space-y-4">
                  {/* Sidebar Header / Brand */}
                  <div className="flex items-center justify-between md:justify-start gap-3">
                    <div className="p-2.5 rounded-2xl bg-gradient-to-br from-amber-400/20 to-purple-500/20 text-amber-300 border border-amber-400/30 font-mono shadow-md">
                      <LayoutDashboard className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                          AURA CRM Admin
                        </h2>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="System Online" />
                      </div>
                      <p className="text-[10px] text-neutral-400 font-mono">
                        Store Management Hub
                      </p>
                    </div>

                    <button
                      onClick={onClose}
                      className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white md:hidden cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Navigation Menu */}
                  <nav className="space-y-1">
                    <button
                      onClick={() => setActiveTab('overview')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'overview'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <TrendingUp className={`w-4 h-4 ${activeTab === 'overview' ? 'text-black' : 'text-amber-400'}`} />
                        <span>Overview & Analytics</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('products')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'products'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Package className={`w-4 h-4 ${activeTab === 'products' ? 'text-black' : 'text-emerald-400'}`} />
                        <span>Product Catalog</span>
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${activeTab === 'products' ? 'bg-black/20 text-black' : 'bg-white/10 text-emerald-300'}`}>
                        {products.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('categories')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'categories'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Layers className={`w-4 h-4 ${activeTab === 'categories' ? 'text-black' : 'text-blue-400'}`} />
                        <span>Category Manager</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('homepage_cms')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'homepage_cms'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Sliders className={`w-4 h-4 ${activeTab === 'homepage_cms' ? 'text-black' : 'text-amber-300'}`} />
                        <span>Homepage CMS</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('media')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'media'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ImageIcon className={`w-4 h-4 ${activeTab === 'media' ? 'text-black' : 'text-pink-400'}`} />
                        <span>Media Library</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('orders')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'orders'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShoppingBag className={`w-4 h-4 ${activeTab === 'orders' ? 'text-black' : 'text-purple-400'}`} />
                        <span>Orders & Invoices</span>
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${activeTab === 'orders' ? 'bg-black/20 text-black' : 'bg-purple-500/20 text-purple-300'}`}>
                        {orders.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('customers')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'customers'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Users className={`w-4 h-4 ${activeTab === 'customers' ? 'text-black' : 'text-teal-400'}`} />
                        <span>Customer CRM</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('coupons')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'coupons'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Percent className={`w-4 h-4 ${activeTab === 'coupons' ? 'text-black' : 'text-amber-400'}`} />
                        <span>Coupons & Promos</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('inventory')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'inventory'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <BarChart3 className={`w-4 h-4 ${activeTab === 'inventory' ? 'text-black' : 'text-orange-400'}`} />
                        <span>Inventory & Stock</span>
                      </div>
                      {lowStockProducts.length > 0 && (
                        <span className="px-1.5 py-0.5 bg-red-500/20 text-red-300 rounded text-[9px] font-mono font-bold">
                          {lowStockProducts.length} LOW
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => setActiveTab('reviews')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'reviews'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MessageSquare className={`w-4 h-4 ${activeTab === 'reviews' ? 'text-black' : 'text-indigo-400'}`} />
                        <span>Reviews & Ratings</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('settings')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'settings'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Settings className={`w-4 h-4 ${activeTab === 'settings' ? 'text-black' : 'text-neutral-400'}`} />
                        <span>Website Settings & SEO</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('gateways')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'gateways'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Zap className={`w-4 h-4 ${activeTab === 'gateways' ? 'text-black' : 'text-emerald-400'}`} />
                        <span>NOWPayments & Gateways</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('shipping')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'shipping'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Truck className={`w-4 h-4 ${activeTab === 'shipping' ? 'text-black' : 'text-amber-400'}`} />
                        <span>Shipping Rules</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab('security')}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                        activeTab === 'security'
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-extrabold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShieldAlert className={`w-4 h-4 ${activeTab === 'security' ? 'text-black' : 'text-red-400'}`} />
                        <span>Security & Activity Logs</span>
                      </div>
                    </button>
                  </nav>
                </div>

                {/* Sidebar Bottom Status Widget */}
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-neutral-400 font-mono">JWT SESSION</span>
                      <span className="text-emerald-400 font-bold font-mono">ACTIVE</span>
                    </div>
                    <p className="text-[10px] text-neutral-300 font-mono truncate">
                      User: admin@aura.com
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-red-400" /> Logout Session
                  </button>
                </div>
              </aside>

              {/* MAIN CONTENT CANVAS */}
              <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#0F0F16]">
                {/* Header Bar */}
                <div className="p-4 sm:p-5 border-b border-white/10 bg-black/40 flex items-center justify-between shrink-0">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-sans">
                        {activeTab === 'overview' && 'Sales & Operational Dashboard'}
                        {activeTab === 'products' && 'Product Catalog & Inventory Control'}
                        {activeTab === 'categories' && 'Category Hierarchy & Taxonomy'}
                        {activeTab === 'homepage_cms' && 'Storefront Homepage CMS Editor'}
                        {activeTab === 'media' && 'Media Asset Manager & CDN Uploads'}
                        {activeTab === 'orders' && 'Customer Orders & Printable Invoices'}
                        {activeTab === 'customers' && 'Customer Accounts & CRM Log'}
                        {activeTab === 'coupons' && 'Promotions & Discount Vouchers'}
                        {activeTab === 'inventory' && 'Inventory Stock & Restock Alerts'}
                        {activeTab === 'reviews' && 'Customer Ratings & Review Moderation'}
                        {activeTab === 'settings' && 'Storefront Metadata & SEO Settings'}
                        {activeTab === 'gateways' && 'Payment Gateways & NOWPayments Crypto'}
                        {activeTab === 'shipping' && 'Logistics & Shipping Rules'}
                        {activeTab === 'security' && 'Security Audit & Activity Logs'}
                      </h3>
                      <span className="px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 text-[10px] font-mono border border-amber-400/20 font-bold hidden sm:inline">
                        FULL CRM/CMS
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={onClose}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Toast Notification */}
                <AnimatePresence>
                  {successMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-emerald-500/20 border-b border-emerald-500/40 px-4 py-2 text-xs font-mono text-emerald-300 text-center flex items-center justify-center gap-2 shrink-0"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>{successMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Scrollable Canvas Body */}
                <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
                  {/* TAB 1: OVERVIEW & ANALYTICS */}
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      {/* Metric Cards Row */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-400/10 via-black to-black border border-amber-400/30">
                          <div className="flex items-center justify-between text-neutral-400 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider">Total Sales</span>
                            <DollarSign className="w-4 h-4 text-amber-400" />
                          </div>
                          <div className="text-2xl font-bold text-white font-mono">${totalRevenue.toFixed(2)}</div>
                          <p className="text-[10px] text-emerald-400 font-mono mt-1">↑ +18.4% vs last week</p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                          <div className="flex items-center justify-between text-neutral-400 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider">Total Orders</span>
                            <ShoppingBag className="w-4 h-4 text-purple-400" />
                          </div>
                          <div className="text-2xl font-bold text-white font-mono">{orders.length}</div>
                          <p className="text-[10px] text-neutral-400 font-mono mt-1">{pendingOrdersCount} pending fulfillment</p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                          <div className="flex items-center justify-between text-neutral-400 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider">Active Products</span>
                            <Package className="w-4 h-4 text-emerald-400" />
                          </div>
                          <div className="text-2xl font-bold text-white font-mono">{products.length}</div>
                          <p className="text-[10px] text-amber-300 font-mono mt-1">{lowStockProducts.length} low stock alert</p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                          <div className="flex items-center justify-between text-neutral-400 mb-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider">Customers</span>
                            <Users className="w-4 h-4 text-teal-400" />
                          </div>
                          <div className="text-2xl font-bold text-white font-mono">{customers.length}</div>
                          <p className="text-[10px] text-teal-300 font-mono mt-1">100% verified stealth accounts</p>
                        </div>
                      </div>

                      {/* Recharts Revenue Graph & Breakdown */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-8 p-5 rounded-3xl bg-black/40 border border-white/10 space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-xs font-bold text-white uppercase font-mono">Revenue Performance Trend</h4>
                              <p className="text-[11px] text-neutral-400">Weekly revenue trajectory ($)</p>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">
                              LIVE METRICS
                            </span>
                          </div>

                          <div className="h-64 w-full pt-2">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={SALES_GRAPH_DATA}>
                                <defs>
                                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                                  </linearGradient>
                                </defs>
                                <XAxis dataKey="day" stroke="#6B7280" fontSize={11} />
                                <YAxis stroke="#6B7280" fontSize={11} />
                                <Tooltip
                                  contentStyle={{ backgroundColor: '#111116', borderColor: '#374151', borderRadius: '12px', color: '#FFF' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        {/* Gateway Payment Method Pie Split */}
                        <div className="lg:col-span-4 p-5 rounded-3xl bg-black/40 border border-white/10 space-y-4 flex flex-col justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase font-mono">Payment Method Split</h4>
                            <p className="text-[11px] text-neutral-400">USDT Crypto vs Credit Cards</p>
                          </div>

                          <div className="h-48 w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie data={GATEWAY_SPLIT_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                                  {GATEWAY_SPLIT_DATA.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </Pie>
                                <Tooltip
                                  contentStyle={{ backgroundColor: '#111116', borderColor: '#374151', borderRadius: '12px', color: '#FFF' }}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>

                          <div className="space-y-1 pt-2 border-t border-white/10">
                            {GATEWAY_SPLIT_DATA.map(item => (
                              <div key={item.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                  <span className="text-neutral-300 font-sans">{item.name}</span>
                                </div>
                                <span className="font-mono font-bold text-white">{item.value}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Low Stock Alerts & Recent Orders */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Low Stock Widget */}
                        <div className="p-5 rounded-3xl bg-amber-500/5 border border-amber-500/20 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-amber-400" />
                              <h4 className="text-xs font-bold text-white uppercase font-mono">Low Stock Inventory Alerts</h4>
                            </div>
                            <button
                              onClick={() => setActiveTab('inventory')}
                              className="text-[10px] text-amber-300 hover:underline font-mono"
                            >
                              Manage Inventory →
                            </button>
                          </div>

                          <div className="space-y-2">
                            {lowStockProducts.slice(0, 3).map(p => (
                              <div key={p.id} className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-xl border border-white/10" />
                                  <div>
                                    <div className="text-xs font-bold text-white">{p.name}</div>
                                    <div className="text-[10px] text-neutral-400 font-mono">SKU: {p.id} • ${p.price}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <span className="px-2 py-0.5 bg-red-500/20 text-red-300 rounded-full text-[10px] font-mono font-bold">
                                    {p.stockCount} left
                                  </span>
                                  <button
                                    onClick={() => {
                                      const updated = products.map(item => item.id === p.id ? { ...item, stockCount: item.stockCount + 25 } : item);
                                      onUpdateProducts(updated);
                                      triggerToast(`Restocked +25 units for ${p.name}`);
                                    }}
                                    className="block mt-1 text-[10px] text-amber-400 hover:underline cursor-pointer"
                                  >
                                    + Restock 25
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Recent Orders Live Stream */}
                        <div className="p-5 rounded-3xl bg-black/40 border border-white/10 space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-white uppercase font-mono">Recent Orders Stream</h4>
                            <button onClick={() => setActiveTab('orders')} className="text-[10px] text-amber-300 hover:underline font-mono">
                              View All ({orders.length}) →
                            </button>
                          </div>

                          <div className="space-y-2">
                            {orders.slice(0, 3).map(order => (
                              <div key={order.id} className="p-3 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                                <div>
                                  <div className="text-xs font-bold text-white">{order.customerName}</div>
                                  <div className="text-[10px] text-neutral-400 font-mono">{order.id} • {order.paymentMethod}</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xs font-bold text-amber-300 font-mono">${order.totalUSD}</div>
                                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-400/20 text-amber-300">
                                    {order.status}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: PRODUCT CATALOG (FULL CRUD) */}
                  {activeTab === 'products' && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="Search catalog by product name, category, or SKU..."
                            value={productSearch}
                            onChange={e => setProductSearch(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <button
                          onClick={() => {
                            setEditingProduct(null);
                            setProductForm({
                              name: '',
                              subtitle: '',
                              category: 'personal-wellness',
                              categoryLabel: 'Personal Wellness',
                              price: 49.99,
                              originalPrice: 79.99,
                              stockCount: 50,
                              image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
                              description: ''
                            });
                            setIsAddingNewProduct(true);
                          }}
                          className="py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-400/20"
                        >
                          <Plus className="w-4 h-4" /> Add New Product
                        </button>
                      </div>

                      {/* Products Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {products
                          .filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.includes(productSearch.toLowerCase()))
                          .map(product => (
                            <div key={product.id} className="p-4 rounded-3xl bg-black/40 border border-white/10 flex flex-col justify-between space-y-4">
                              <div className="space-y-3">
                                <div className="relative h-40 rounded-2xl overflow-hidden bg-black border border-white/10">
                                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-amber-300 border border-white/10">
                                    {product.categoryLabel || product.category}
                                  </div>
                                </div>

                                <div>
                                  <h4 className="text-sm font-bold text-white line-clamp-1">{product.name}</h4>
                                  <p className="text-xs text-neutral-400 line-clamp-1">{product.subtitle}</p>
                                </div>

                                <div className="flex items-center justify-between pt-1 font-mono">
                                  <div className="text-amber-300 font-bold text-sm">${product.price}</div>
                                  <span className={`px-2 py-0.5 rounded text-[10px] ${product.stockCount > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                                    {product.stockCount} in stock
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                                <button
                                  onClick={() => {
                                    setEditingProduct(product);
                                    setProductForm(product);
                                    setIsAddingNewProduct(true);
                                  }}
                                  className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                                >
                                  <Edit2 className="w-3.5 h-3.5 text-amber-400" /> Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 transition-all cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: CATEGORY MANAGER */}
                  {activeTab === 'categories' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-white uppercase font-mono">Storefront Categories Hierarchy</h4>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCategory(null);
                            setCategoryForm({ title: '', subtitle: '', image: '', badge: '', itemCount: 0 });
                            setIsAddingCategory(true);
                          }}
                          className="py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-lg shadow-amber-400/20"
                        >
                          <Plus className="w-4 h-4" /> Add Category
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categoriesList.map(cat => (
                          <div key={cat.id} className="p-4 rounded-3xl bg-black/40 border border-white/10 flex items-center justify-between gap-4 group hover:border-amber-400/30 transition-all">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                              <img src={cat.image} alt={cat.title} className="w-12 h-12 object-cover rounded-2xl border border-white/10 shrink-0" />
                              <div className="min-w-0 flex-1">
                                <h5 className="text-xs font-bold text-white truncate">{cat.title}</h5>
                                <p className="text-[10px] text-neutral-400 line-clamp-1">{cat.subtitle}</p>
                                <span className="text-[9px] font-mono text-amber-300">{cat.itemCount} Items</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingCategory(cat);
                                  setCategoryForm({
                                    title: cat.title,
                                    subtitle: cat.subtitle,
                                    image: cat.image,
                                    badge: cat.badge || '',
                                    itemCount: cat.itemCount || 0
                                  });
                                  setIsAddingCategory(true);
                                }}
                                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-400 cursor-pointer transition-colors"
                                title="Edit Category"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat.id)}
                                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer transition-colors"
                                title="Delete Category"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: HOMEPAGE CMS EDITOR */}
                  {activeTab === 'homepage_cms' && (
                    <div className="space-y-6 bg-black/40 p-6 rounded-3xl border border-white/10">
                      <h4 className="text-xs font-bold text-amber-300 uppercase font-mono flex items-center gap-2">
                        <Sliders className="w-4 h-4" /> Storefront Hero & Content CMS
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero Badge Text</label>
                          <input
                            type="text"
                            value={cmsConfig.heroBadge}
                            onChange={e => setCmsConfig({ ...cmsConfig, heroBadge: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero CTA Button Text</label>
                          <input
                            type="text"
                            value={cmsConfig.heroCtaText}
                            onChange={e => setCmsConfig({ ...cmsConfig, heroCtaText: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero Main Headline</label>
                          <input
                            type="text"
                            value={cmsConfig.heroHeadline}
                            onChange={e => setCmsConfig({ ...cmsConfig, heroHeadline: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero Gradient Highlight Text</label>
                          <input
                            type="text"
                            value={cmsConfig.heroHeadlineHighlight}
                            onChange={e => setCmsConfig({ ...cmsConfig, heroHeadlineHighlight: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero Subtitle / Description</label>
                          <textarea
                            rows={3}
                            value={cmsConfig.heroSubtitle}
                            onChange={e => setCmsConfig({ ...cmsConfig, heroSubtitle: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Hero Background Image URL</label>
                          <input
                            type="text"
                            value={cmsConfig.heroBgImage}
                            onChange={e => setCmsConfig({ ...cmsConfig, heroBgImage: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex justify-end">
                        <button
                          onClick={() => triggerToast('Homepage CMS settings saved successfully.')}
                          className="py-2.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Save Homepage Changes
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: MEDIA MANAGER */}
                  {activeTab === 'media' && (
                    <div className="space-y-6">
                      {/* Hidden File Input for Native File Browser */}
                      <input
                        type="file"
                        ref={mediaFileInputRef}
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={e => {
                          if (e.target.files && e.target.files.length > 0) {
                            handleProcessMediaFiles(e.target.files);
                            e.target.value = '';
                          }
                        }}
                      />

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="Search media assets..."
                            value={mediaSearch}
                            onChange={e => setMediaSearch(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => mediaFileInputRef.current?.click()}
                            className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all border border-white/10"
                          >
                            <ImageIcon className="w-4 h-4 text-amber-400" /> Browse Local Files
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsUploadMediaOpen(true)}
                            className="py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-amber-400/20"
                          >
                            <Upload className="w-4 h-4" /> Upload Media
                          </button>
                        </div>
                      </div>

                      {/* DRAG AND DROP ZONE */}
                      <div
                        onDragOver={e => {
                          e.preventDefault();
                          setMediaDragActive(true);
                        }}
                        onDragLeave={() => setMediaDragActive(false)}
                        onDrop={e => {
                          e.preventDefault();
                          setMediaDragActive(false);
                          if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                            handleProcessMediaFiles(e.dataTransfer.files);
                          }
                        }}
                        onClick={() => mediaFileInputRef.current?.click()}
                        className={`p-6 rounded-3xl border-2 border-dashed transition-all cursor-pointer text-center ${
                          mediaDragActive
                            ? 'border-amber-400 bg-amber-400/10'
                            : 'border-white/15 bg-black/20 hover:border-amber-400/50 hover:bg-black/40'
                        }`}
                      >
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                            <Upload className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">
                              Drag & drop image files here, or <span className="text-amber-400 underline font-bold">click to browse</span>
                            </p>
                            <p className="text-[10px] text-neutral-400 font-mono mt-1">
                              Supports PNG, JPG, WEBP, GIF, SVG • Auto-converts to CDN Data URLs
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* MEDIA ASSETS GRID */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {mediaList
                          .filter(m => m.name.toLowerCase().includes(mediaSearch.toLowerCase()))
                          .map(media => (
                            <div key={media.id} className="p-3 rounded-2xl bg-black/40 border border-white/10 space-y-2 group hover:border-amber-400/40 transition-all">
                              <div className="h-32 rounded-xl overflow-hidden bg-black border border-white/10 relative">
                                <img src={media.url} alt={media.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteMedia(media.id);
                                    }}
                                    className="p-1.5 rounded-lg bg-red-500/80 hover:bg-red-500 text-white backdrop-blur-md cursor-pointer transition-all"
                                    title="Delete Media"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[9px] font-mono text-amber-300">
                                  {media.folder || 'Uploads'}
                                </div>
                              </div>
                              <div className="text-[11px] font-bold text-white truncate">{media.name}</div>
                              <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono pt-1 border-t border-white/5">
                                <span>{media.sizeKb} KB</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard.writeText(media.url);
                                    triggerToast('Image URL copied to clipboard.');
                                  }}
                                  className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
                                >
                                  <Copy className="w-3 h-3" /> Copy URL
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 6: ORDERS & INVOICES */}
                  {activeTab === 'orders' && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="Search orders by ID, customer name, email, or AWB tracking..."
                            value={orderSearch}
                            onChange={e => setOrderSearch(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                          />
                        </div>

                        <button
                          onClick={handleExportOrdersCSV}
                          className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 border border-amber-400/30 cursor-pointer"
                        >
                          <Download className="w-4 h-4" /> Export CSV
                        </button>
                      </div>

                      {/* Orders Table */}
                      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-black/40">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-white/[0.04] text-neutral-400 font-mono uppercase text-[10px] border-b border-white/10">
                            <tr>
                              <th className="p-3.5">Order ID</th>
                              <th className="p-3.5">Customer Details</th>
                              <th className="p-3.5">Payment</th>
                              <th className="p-3.5">Total</th>
                              <th className="p-3.5">Status</th>
                              <th className="p-3.5 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {orders
                              .filter(
                                o =>
                                  o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
                                  o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
                                  o.customerEmail.toLowerCase().includes(orderSearch.toLowerCase())
                              )
                              .map(order => (
                                <tr key={order.id} className="hover:bg-white/[0.02]">
                                  <td className="p-3.5 font-mono font-bold text-amber-300">{order.id}</td>
                                  <td className="p-3.5">
                                    <div className="font-bold text-white">{order.customerName}</div>
                                    <div className="text-[10px] text-neutral-400">{order.customerEmail}</div>
                                  </td>
                                  <td className="p-3.5 font-mono text-neutral-300">{order.paymentMethod}</td>
                                  <td className="p-3.5 font-mono font-bold text-white">${order.totalUSD}</td>
                                  <td className="p-3.5">
                                    <span
                                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                                        order.status === 'Delivered'
                                          ? 'bg-emerald-500/20 text-emerald-300'
                                          : order.status === 'In Transit'
                                          ? 'bg-purple-500/20 text-purple-300'
                                          : order.status === 'Processing'
                                          ? 'bg-amber-400/20 text-amber-300'
                                          : 'bg-red-500/20 text-red-300'
                                      }`}
                                    >
                                      {order.status}
                                    </span>
                                  </td>
                                  <td className="p-3.5 text-right space-x-2">
                                    <button
                                      onClick={() => setSelectedInvoiceOrder(order)}
                                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 cursor-pointer"
                                      title="Print Official Invoice"
                                    >
                                      <Printer className="w-4 h-4" />
                                    </button>

                                    <button
                                      onClick={() => handleUpdateOrderStatus(order.id, order.status === 'Processing' ? 'In Transit' : 'Delivered')}
                                      className="p-1.5 rounded-lg bg-amber-400/10 text-amber-300 hover:bg-amber-400/20 cursor-pointer"
                                      title="Advance Status"
                                    >
                                      <RefreshCw className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* TAB 7: CUSTOMERS CRM */}
                  {activeTab === 'customers' && (
                    <div className="space-y-6">
                      <div className="relative">
                        <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search customers by name, email, or phone..."
                          value={customerSearch}
                          onChange={e => setCustomerSearch(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {customers
                          .filter(c => c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.email.toLowerCase().includes(customerSearch.toLowerCase()))
                          .map(customer => (
                            <div key={customer.id} className="p-5 rounded-3xl bg-black/40 border border-white/10 space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="font-bold text-white text-sm">{customer.name}</div>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${customer.status === 'VIP' ? 'bg-purple-500/20 text-purple-300 font-bold' : customer.status === 'Banned' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                                  {customer.status}
                                </span>
                              </div>

                              <div className="text-xs text-neutral-400 space-y-1 font-mono">
                                <div className="flex items-center gap-1.5">
                                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                                  <span>{customer.email}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>{customer.phone}</span>
                                </div>
                              </div>

                              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                                <div>
                                  <span className="text-neutral-400 block text-[10px]">Spend</span>
                                  <strong className="text-amber-300">${customer.lifetimeSpendUSD}</strong>
                                </div>
                                <div>
                                  <span className="text-neutral-400 block text-[10px]">Orders</span>
                                  <strong className="text-white">{customer.totalOrders}</strong>
                                </div>
                                <button
                                  onClick={() => {
                                    const updated = customers.map(c => c.id === customer.id ? { ...c, status: c.status === 'Banned' ? 'Active' : 'Banned' } as AdminCustomer : c);
                                    setCustomers(updated);
                                    triggerToast(`Customer ${customer.name} status updated.`);
                                  }}
                                  className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-neutral-300 cursor-pointer"
                                >
                                  {customer.status === 'Banned' ? <UserCheck className="w-4 h-4 text-emerald-400" /> : <UserX className="w-4 h-4 text-red-400" />}
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 8: COUPONS & PROMOS */}
                  {activeTab === 'coupons' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-white uppercase font-mono">Store Voucher Codes & Discount Rules</h4>
                        <button
                          onClick={() => {
                            const code = prompt('Enter new Coupon Code (e.g. VIP25):');
                            if (code) {
                              const newC: AdminCoupon = {
                                id: `c-${Date.now()}`,
                                code: code.toUpperCase(),
                                discountType: 'percentage',
                                discountValue: 25,
                                minPurchase: 100,
                                expiryDate: '2026-12-31',
                                usageLimit: 100,
                                timesUsed: 0,
                                isActive: true
                              };
                              setCoupons([newC, ...coupons]);
                              triggerToast(`Coupon ${code.toUpperCase()} created!`);
                            }
                          }}
                          className="py-2 px-3.5 rounded-xl bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" /> Create Coupon
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {coupons.map(coupon => (
                          <div key={coupon.id} className="p-4 rounded-3xl bg-black/40 border border-white/10 flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300 font-mono font-bold text-sm">
                                  {coupon.code}
                                </span>
                                <span className="text-[10px] text-neutral-400 font-mono">
                                  {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `$${coupon.discountValue} OFF`}
                                </span>
                              </div>
                              <p className="text-[11px] text-neutral-400 mt-1">
                                Min Purchase: ${coupon.minPurchase} • Expires: {coupon.expiryDate}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                const updated = coupons.filter(c => c.id !== coupon.id);
                                setCoupons(updated);
                                triggerToast(`Coupon ${coupon.code} deleted.`);
                              }}
                              className="p-2 rounded-xl bg-red-500/10 text-red-300 hover:bg-red-500/20 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 9: INVENTORY & STOCK */}
                  {activeTab === 'inventory' && (
                    <div className="space-y-6">
                      <h4 className="text-xs font-bold text-white uppercase font-mono">Stock Level Controls</h4>

                      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-black/40">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-white/[0.04] text-neutral-400 font-mono uppercase text-[10px] border-b border-white/10">
                            <tr>
                              <th className="p-3.5">Product</th>
                              <th className="p-3.5">Category</th>
                              <th className="p-3.5">Price</th>
                              <th className="p-3.5">Current Stock</th>
                              <th className="p-3.5 text-right">Quick Restock</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {products.map(p => (
                              <tr key={p.id} className="hover:bg-white/[0.02]">
                                <td className="p-3.5 flex items-center gap-3">
                                  <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover border border-white/10" />
                                  <span className="font-bold text-white">{p.name}</span>
                                </td>
                                <td className="p-3.5 font-mono text-neutral-400">{p.category}</td>
                                <td className="p-3.5 font-mono text-amber-300">${p.price}</td>
                                <td className="p-3.5">
                                  <span className={`px-2 py-0.5 rounded font-mono font-bold ${p.stockCount < 10 ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                                    {p.stockCount} units
                                  </span>
                                </td>
                                <td className="p-3.5 text-right space-x-2">
                                  <button
                                    onClick={() => {
                                      const updated = products.map(item => item.id === p.id ? { ...item, stockCount: item.stockCount + 10 } : item);
                                      onUpdateProducts(updated);
                                      triggerToast(`Added +10 stock to ${p.name}`);
                                    }}
                                    className="px-2.5 py-1 rounded bg-amber-400/10 text-amber-300 hover:bg-amber-400/20 font-mono text-[10px] cursor-pointer"
                                  >
                                    +10 Units
                                  </button>
                                  <button
                                    onClick={() => {
                                      const updated = products.map(item => item.id === p.id ? { ...item, stockCount: item.stockCount + 50 } : item);
                                      onUpdateProducts(updated);
                                      triggerToast(`Added +50 stock to ${p.name}`);
                                    }}
                                    className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 font-mono text-[10px] cursor-pointer"
                                  >
                                    +50 Units
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* TAB 10: REVIEWS MODERATION */}
                  {activeTab === 'reviews' && (
                    <div className="space-y-6">
                      <h4 className="text-xs font-bold text-white uppercase font-mono">Customer Reviews Moderation</h4>

                      <div className="space-y-4">
                        {reviews.map(rev => (
                          <div key={rev.id} className="p-4 rounded-3xl bg-black/40 border border-white/10 space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white text-sm">{rev.author}</span>
                                <span className="text-amber-400 text-xs font-mono">{'★'.repeat(rev.rating)}</span>
                              </div>
                              <span className="text-[10px] text-neutral-400 font-mono">{rev.date}</span>
                            </div>
                            <p className="text-xs text-neutral-300 italic font-serif">"{rev.comment}"</p>
                            <p className="text-[10px] text-neutral-400 font-mono">Product: {rev.productName}</p>

                            {rev.adminReply && (
                              <div className="p-2.5 rounded-xl bg-amber-400/5 border border-amber-400/20 text-xs text-amber-200/90 font-mono">
                                💬 <strong>Admin Reply:</strong> {rev.adminReply}
                              </div>
                            )}

                            <div className="pt-2 flex items-center justify-end gap-2">
                              <button
                                onClick={() => {
                                  const reply = prompt('Enter Admin Reply to this review:');
                                  if (reply) {
                                    const updated = reviews.map(r => r.id === rev.id ? { ...r, adminReply: reply } : r);
                                    setReviews(updated);
                                    triggerToast('Reply posted.');
                                  }
                                }}
                                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 text-xs cursor-pointer"
                              >
                                Reply
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 11: WEBSITE SETTINGS & SEO */}
                  {activeTab === 'settings' && (
                    <div className="space-y-6 bg-black/40 p-6 rounded-3xl border border-white/10 text-left">
                      <h4 className="text-xs font-bold text-amber-300 uppercase font-mono flex items-center gap-2">
                        <Globe className="w-4 h-4" /> Global Website Metadata & SEO
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Storefront Name</label>
                          <input
                            type="text"
                            value={cmsConfig.websiteName}
                            onChange={e => setCmsConfig({ ...cmsConfig, websiteName: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">SEO Meta Title</label>
                          <input
                            type="text"
                            value={cmsConfig.metaTitle}
                            onChange={e => setCmsConfig({ ...cmsConfig, metaTitle: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">SEO Meta Description</label>
                          <textarea
                            rows={2}
                            value={cmsConfig.metaDescription}
                            onChange={e => setCmsConfig({ ...cmsConfig, metaDescription: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Google Analytics Tracking ID</label>
                          <input
                            type="text"
                            value={cmsConfig.googleAnalyticsId}
                            onChange={e => setCmsConfig({ ...cmsConfig, googleAnalyticsId: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Facebook Pixel ID</label>
                          <input
                            type="text"
                            value={cmsConfig.facebookPixelId}
                            onChange={e => setCmsConfig({ ...cmsConfig, facebookPixelId: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                        <button
                          onClick={() => {
                            const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://aurawellness.com/</loc><changefreq>daily</changefreq></url>\n</urlset>`;
                            const blob = new Blob([xml], { type: 'text/xml' });
                            const link = document.createElement('a');
                            link.href = URL.createObjectURL(blob);
                            link.download = 'sitemap.xml';
                            link.click();
                            triggerToast('Sitemap.xml generated and downloaded.');
                          }}
                          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-300 font-bold text-xs flex items-center gap-2 cursor-pointer"
                        >
                          <Download className="w-4 h-4" /> Export Sitemap.xml
                        </button>

                        <button
                          onClick={() => triggerToast('SEO Settings saved.')}
                          className="py-2.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Save Settings
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 12: NOWPAYMENTS & GATEWAYS */}
                  {activeTab === 'gateways' && (
                    <div className="space-y-6 bg-black/40 p-6 rounded-3xl border border-white/10 text-left">
                      <h4 className="text-xs font-bold text-emerald-400 uppercase font-mono flex items-center gap-2">
                        <Zap className="w-4 h-4" /> NOWPayments USDT Crypto & Card Gateway Setup
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">NOWPayments Merchant API Key</label>
                          <input
                            type="text"
                            value={nowConfig.apiKey}
                            onChange={e => setNowConfig({ ...nowConfig, apiKey: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">IPN Secret Key</label>
                          <input
                            type="password"
                            value={nowConfig.ipnSecret}
                            onChange={e => setNowConfig({ ...nowConfig, ipnSecret: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Payout USDT TRC20 Wallet Address</label>
                          <input
                            type="text"
                            value={nowConfig.payoutWalletUSDT}
                            onChange={e => setNowConfig({ ...nowConfig, payoutWalletUSDT: e.target.value })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex justify-end">
                        <button
                          onClick={() => triggerToast('NOWPayments gateway configuration saved.')}
                          className="py-2.5 px-6 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Save Gateway Configuration
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 13: SHIPPING RULES */}
                  {activeTab === 'shipping' && (
                    <div className="space-y-6 bg-black/40 p-6 rounded-3xl border border-white/10 text-left">
                      <h4 className="text-xs font-bold text-amber-300 uppercase font-mono flex items-center gap-2">
                        <Truck className="w-4 h-4" /> Stealth Logistics & Free Shipping Thresholds
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Standard Stealth Delivery Fee ($)</label>
                          <input
                            type="number"
                            value={cmsConfig.shipping.standardFee}
                            onChange={e => setCmsConfig({ ...cmsConfig, shipping: { ...cmsConfig.shipping, standardFee: Number(e.target.value) } })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Free Shipping Order Threshold ($)</label>
                          <input
                            type="number"
                            value={cmsConfig.shipping.freeThreshold}
                            onChange={e => setCmsConfig({ ...cmsConfig, shipping: { ...cmsConfig.shipping, freeThreshold: Number(e.target.value) } })}
                            className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex justify-end">
                        <button
                          onClick={() => triggerToast('Shipping rules updated.')}
                          className="py-2.5 px-6 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Save Logistics Rules
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 14: SECURITY & ACTIVITY LOGS */}
                  {activeTab === 'security' && (
                    <div className="space-y-6">
                      <h4 className="text-xs font-bold text-white uppercase font-mono flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-red-400" /> Security Audit Logs & System Health
                      </h4>

                      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-black/40">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-white/[0.04] text-neutral-400 uppercase text-[10px] border-b border-white/10">
                            <tr>
                              <th className="p-3.5">Timestamp</th>
                              <th className="p-3.5">Admin Email</th>
                              <th className="p-3.5">Action Executed</th>
                              <th className="p-3.5">IP Address</th>
                              <th className="p-3.5">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {activityLogs.map(log => (
                              <tr key={log.id} className="hover:bg-white/[0.02]">
                                <td className="p-3.5 text-neutral-400">{log.timestamp}</td>
                                <td className="p-3.5 text-amber-300 font-bold">{log.adminEmail}</td>
                                <td className="p-3.5 text-white">{log.action}</td>
                                <td className="p-3.5 text-neutral-400">{log.ipAddress}</td>
                                <td className="p-3.5">
                                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-bold">
                                    {log.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </main>
            </>
          )}

          {/* EDIT PRODUCT FORM MODAL OVERLAY */}
          {isAddingNewProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <div className="bg-[#121218] border border-amber-400/30 rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-4 text-left text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="text-sm font-bold uppercase font-mono text-amber-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {editingProduct ? 'Edit Catalog Product' : 'Create New Product'}
                  </h3>
                  <button onClick={() => setIsAddingNewProduct(false)} className="text-neutral-400 hover:text-white cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-mono uppercase text-amber-300 mb-1">Product Title *</label>
                      <input
                        type="text"
                        placeholder="e.g. AURA Symphony Duo Massager"
                        value={productForm.name || ''}
                        onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                        className="w-full bg-white/[0.04] border border-white/15 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-white text-sm font-medium focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Subtitle / Tagline</label>
                      <input
                        type="text"
                        placeholder="e.g. Dual-Motor Ergonomic Sculptor"
                        value={productForm.subtitle || ''}
                        onChange={e => setProductForm({ ...productForm, subtitle: e.target.value })}
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Store Category *</label>
                      <select
                        value={productForm.category || 'personal-wellness'}
                        onChange={e => {
                          const selectedCatId = e.target.value;
                          const matched = categoriesList.find(c => c.id === selectedCatId);
                          setProductForm({
                            ...productForm,
                            category: selectedCatId,
                            categoryLabel: matched ? matched.title : selectedCatId
                          });
                        }}
                        className="w-full bg-[#1a1a24] border border-white/15 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-400"
                      >
                        <option value="personal-wellness">Personal Wellness</option>
                        <option value="couples">Couples</option>
                        <option value="massage">Botanicals & Oils</option>
                        <option value="accessories">Silk & Essentials</option>
                        <option value="gift-sets">Gift Sets</option>
                        {categoriesList
                          .filter(c => !['personal-wellness', 'couples', 'massage', 'accessories', 'gift-sets'].includes(c.id))
                          .map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.title}</option>
                          ))
                        }
                      </select>
                    </div>

                    {/* PRICE FIELD - EMPHASIZED */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-amber-300 mb-1 flex items-center justify-between">
                        <span>Selling Price ($ USD) *</span>
                        <span className="text-amber-400 font-bold">$ USD</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-amber-300 font-bold font-mono text-sm">$</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="49.99"
                          value={productForm.price !== undefined ? productForm.price : ''}
                          onChange={e => setProductForm({ ...productForm, price: e.target.value === '' ? '' as any : parseFloat(e.target.value) })}
                          className="w-full bg-amber-400/10 border border-amber-400/40 rounded-xl pl-8 pr-3 py-2 text-white font-mono text-sm font-bold focus:outline-none focus:border-amber-400"
                          required
                        />
                      </div>
                    </div>

                    {/* ORIGINAL PRICE FIELD */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">
                        Original / Strikethrough Price ($ USD)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2 text-neutral-400 font-mono text-xs">$</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="79.99"
                          value={productForm.originalPrice !== undefined && productForm.originalPrice !== null ? productForm.originalPrice : ''}
                          onChange={e => setProductForm({ ...productForm, originalPrice: e.target.value === '' ? undefined : parseFloat(e.target.value) })}
                          className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-7 pr-3 py-2 text-white font-mono focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Stock Quantity *</label>
                      <input
                        type="number"
                        min="0"
                        placeholder="50"
                        value={productForm.stockCount !== undefined ? productForm.stockCount : 50}
                        onChange={e => setProductForm({ ...productForm, stockCount: parseInt(e.target.value, 10) || 0 })}
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-400"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Badge Tag</label>
                      <input
                        type="text"
                        placeholder="e.g. BESTSELLER, NEW, 20% OFF"
                        value={productForm.badge || ''}
                        onChange={e => setProductForm({ ...productForm, badge: e.target.value })}
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[10px] font-mono uppercase text-neutral-400">Main Product Image URL / File</label>
                        <button
                          type="button"
                          onClick={() => {
                            const input = document.createElement('input');
                            input.type = 'file';
                            input.accept = 'image/*';
                            input.onchange = (e: any) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (re) => {
                                  if (re.target?.result) {
                                    setProductForm(prev => ({ ...prev, image: re.target?.result as string }));
                                    triggerToast('Product image file uploaded successfully.');
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            };
                            input.click();
                          }}
                          className="text-[10px] font-bold text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Upload className="w-3 h-3" /> Upload Local Image
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="https://..."
                          value={productForm.image || ''}
                          onChange={e => setProductForm({ ...productForm, image: e.target.value })}
                          className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      {productForm.image && (
                        <div className="mt-2 flex items-center gap-3 p-2 rounded-xl bg-black/40 border border-white/10">
                          <img src={productForm.image} alt="Preview" className="w-12 h-12 rounded-lg object-cover border border-white/10" />
                          <div className="text-[10px] text-neutral-400 font-mono">Image Preview Active</div>
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Product Description</label>
                      <textarea
                        rows={3}
                        placeholder="Detailed luxury product description..."
                        value={productForm.description || ''}
                        onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingNewProduct(false)}
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider cursor-pointer transition-all shadow-lg shadow-amber-400/20"
                    >
                      Save Product to Website
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* OFFICIAL PRINTABLE INVOICE MODAL OVERLAY */}
          {selectedInvoiceOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
              <div className="bg-white text-black p-8 rounded-3xl max-w-xl w-full shadow-2xl space-y-6 font-sans text-left relative">
                <div className="flex items-center justify-between border-b pb-4 border-neutral-200">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-neutral-900 font-serif">AURA INTIMACY RECEIPT</h2>
                    <p className="text-xs text-neutral-500 font-mono">Confidential Stealth Logistics • AURA Stockholm</p>
                  </div>
                  <button onClick={() => setSelectedInvoiceOrder(null)} className="p-1 rounded-full bg-neutral-100 hover:bg-neutral-200 cursor-pointer">
                    <X className="w-5 h-5 text-neutral-700" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-neutral-400 block uppercase">Order ID</span>
                    <strong className="text-neutral-900">{selectedInvoiceOrder.id}</strong>
                  </div>
                  <div>
                    <span className="text-neutral-400 block uppercase">Tracking AWB</span>
                    <strong className="text-neutral-900">{selectedInvoiceOrder.trackingAWB}</strong>
                  </div>
                  <div>
                    <span className="text-neutral-400 block uppercase">Customer Name</span>
                    <strong className="text-neutral-900">{selectedInvoiceOrder.customerName}</strong>
                  </div>
                  <div>
                    <span className="text-neutral-400 block uppercase">Payment Method</span>
                    <strong className="text-emerald-700">{selectedInvoiceOrder.paymentMethod}</strong>
                  </div>
                </div>

                <div className="p-3 bg-neutral-50 rounded-xl text-xs space-y-1 font-mono">
                  <span className="text-neutral-400 uppercase text-[10px]">Stealth Shipping Label</span>
                  <div className="font-bold text-neutral-800">{selectedInvoiceOrder.stealthLabel}</div>
                  <div className="text-neutral-600">{selectedInvoiceOrder.address}</div>
                </div>

                <div className="space-y-2 border-t pt-3 border-neutral-200">
                  <span className="text-xs font-bold text-neutral-900 uppercase font-mono">Purchased Line Items</span>
                  {selectedInvoiceOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-xs py-1 border-b border-neutral-100 font-mono">
                      <span>{item.name} ({item.color}) x{item.quantity}</span>
                      <strong className="text-neutral-900">${(item.price * item.quantity).toFixed(2)}</strong>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm font-bold pt-2 font-mono">
                    <span>Total Amount Paid</span>
                    <span className="text-emerald-700">${selectedInvoiceOrder.totalUSD} USD</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center">
                  <button
                    onClick={() => window.print()}
                    className="w-full py-3 bg-neutral-900 hover:bg-black text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" /> Print PDF Official Invoice
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* UPLOAD MEDIA MODAL OVERLAY */}
          {isUploadMediaOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <div className="bg-[#121218] border border-amber-400/30 rounded-3xl p-6 max-w-lg w-full space-y-5 text-left text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="text-sm font-bold uppercase font-mono text-amber-300 flex items-center gap-2">
                    <Upload className="w-4 h-4" /> Upload Media Asset
                  </h3>
                  <button onClick={() => setIsUploadMediaOpen(false)} className="text-neutral-400 hover:text-white cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* File Pick Button */}
                <div className="p-5 rounded-2xl bg-black/50 border border-white/10 text-center space-y-3">
                  <p className="text-xs text-neutral-300 font-medium">
                    Select images from your computer or mobile device
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      mediaFileInputRef.current?.click();
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-400/20"
                  >
                    <ImageIcon className="w-4 h-4" /> Choose Local Image Files
                  </button>
                </div>

                <div className="relative flex items-center justify-center text-center">
                  <div className="border-t border-white/10 w-full"></div>
                  <span className="bg-[#121218] px-3 text-[10px] font-mono uppercase text-neutral-400 absolute">OR ENTER IMAGE URL</span>
                </div>

                {/* URL Form */}
                <form onSubmit={handleAddMediaByUrl} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Asset Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Hero Banner 2026"
                      value={newMediaNameInput}
                      onChange={e => setNewMediaNameInput(e.target.value)}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Target Folder / Category</label>
                    <select
                      value={newMediaFolder}
                      onChange={e => setNewMediaFolder(e.target.value)}
                      className="w-full bg-[#1a1a24] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400 font-mono"
                    >
                      <option value="Uploads">Uploads</option>
                      <option value="Products">Products</option>
                      <option value="Banners">Banners</option>
                      <option value="Hero">Hero</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Web Image URL</label>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/..."
                      value={newMediaUrlInput}
                      onChange={e => setNewMediaUrlInput(e.target.value)}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {newMediaUrlInput && (
                    <div className="h-28 rounded-xl overflow-hidden bg-black border border-white/10 relative">
                      <img src={newMediaUrlInput} alt="Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsUploadMediaOpen(false)}
                      className="px-4 py-2 rounded-xl bg-white/5 text-neutral-300 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                    >
                      Save to Media Library
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* CATEGORY ADD/EDIT MODAL OVERLAY */}
          {isAddingCategory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <div className="bg-[#121218] border border-amber-400/30 rounded-3xl p-6 max-w-lg w-full space-y-5 text-left text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="text-sm font-bold uppercase font-mono text-amber-300 flex items-center gap-2">
                    <Layers className="w-4 h-4" /> {editingCategory ? 'Edit Store Category' : 'Create New Category'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingCategory(false);
                      setEditingCategory(null);
                    }}
                    className="text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Category Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Couples Wellness"
                      value={categoryForm.title}
                      onChange={e => setCategoryForm({ ...categoryForm, title: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Subtitle / Short Description</label>
                    <input
                      type="text"
                      placeholder="e.g. Shared pleasure & intimacy devices"
                      value={categoryForm.subtitle}
                      onChange={e => setCategoryForm({ ...categoryForm, subtitle: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[10px] font-mono uppercase text-neutral-400">Category Cover Image URL / File</label>
                      <button
                        type="button"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e: any) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (re) => {
                                if (re.target?.result) {
                                  setCategoryForm(prev => ({ ...prev, image: re.target?.result as string }));
                                  triggerToast('Category image uploaded.');
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          };
                          input.click();
                        }}
                        className="text-[10px] font-bold text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Upload className="w-3 h-3" /> Browse Image File
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={categoryForm.image}
                      onChange={e => setCategoryForm({ ...categoryForm, image: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {categoryForm.image && (
                    <div className="h-28 rounded-2xl overflow-hidden bg-black border border-white/10 relative">
                      <img src={categoryForm.image} alt="Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Badge Tag (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Popular, New"
                        value={categoryForm.badge}
                        onChange={e => setCategoryForm({ ...categoryForm, badge: e.target.value })}
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Item Count</label>
                      <input
                        type="number"
                        min="0"
                        value={categoryForm.itemCount}
                        onChange={e => setCategoryForm({ ...categoryForm, itemCount: Number(e.target.value) })}
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingCategory(false);
                        setEditingCategory(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-white/5 text-neutral-300 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                    >
                      {editingCategory ? 'Update Category' : 'Save Category'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
