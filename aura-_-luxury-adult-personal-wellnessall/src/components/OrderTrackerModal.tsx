import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  MapPin,
  Calendar,
  Lock,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Copy,
  Check,
  BellRing,
  ExternalLink,
  Navigation,
  Radio,
  Wifi,
  RefreshCw,
  FileText,
  Printer,
  Download,
  Building2
} from 'lucide-react';
import { PRODUCTS } from '../data/products';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TrackingStage {
  id: string;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  completed: boolean;
  current: boolean;
}

interface OrderDetails {
  orderNumber: string;
  customerEmail: string;
  status: 'Processing' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  carrier: string;
  trackingCode: string;
  estimatedDelivery: string;
  destination: string;
  items: Array<{
    name: string;
    stealthLabel: string;
    qty: number;
    price: number;
    image: string;
  }>;
  stages: TrackingStage[];
}

// Preset Mock Orders for easy testing
const SAMPLE_ORDERS: Record<string, OrderDetails> = {
  'AU-98214-US': {
    orderNumber: 'AU-98214-US',
    customerEmail: 'alex.v@aura-wellness.com',
    status: 'In Transit',
    carrier: 'Shiprocket Express Logistics (US Partner)',
    trackingCode: 'SR-US-982148731',
    estimatedDelivery: '3 - 5 Business Days',
    destination: 'Chicago, IL 60611, United States',
    items: [
      {
        name: PRODUCTS[0]?.name || 'AURA 12 Inch Dual Density Huge Silicone Dildo',
        stealthLabel: 'Precision Silicone Body Module',
        qty: 1,
        price: PRODUCTS[0]?.price || 35.45,
        image: PRODUCTS[0]?.image || ''
      },
      {
        name: 'AURA Silk Botanical Intimate Oil',
        stealthLabel: 'Organic Botanical Skin Elixir',
        qty: 1,
        price: 28.00,
        image: 'https://images.unsplash.com/photo-1608248597260-2646f9261a34?auto=format&fit=crop&q=80&w=300'
      }
    ],
    stages: [
      {
        id: '1',
        title: 'Order Confirmed & Payment Verified',
        description: 'Anonymous billing authorization processed under neutral statement line AW-RETAIL LOGISTICS.',
        location: 'AURA US Central Warehouse, Reno, NV 89502',
        timestamp: 'Yesterday, 10:14 AM',
        completed: true,
        current: false
      },
      {
        id: '2',
        title: 'Dispatched from US Warehouse',
        description: 'Packed at 1045 Executive Pkwy, Reno, NV 89502 in double-walled plain box with security seal.',
        location: 'AURA US Central Warehouse, NV 89502',
        timestamp: 'Yesterday, 02:30 PM',
        completed: true,
        current: false
      },
      {
        id: '3',
        title: 'Handed Over to Shiprocket Express',
        description: 'Shiprocket courier picked up package from warehouse. Express transit underway.',
        location: 'Shiprocket Hub - Reno, NV',
        timestamp: 'Yesterday, 06:45 PM',
        completed: true,
        current: false
      },
      {
        id: '4',
        title: 'In Transit via Shiprocket Express (3-5 Days)',
        description: 'Package en route through Shiprocket high-speed US express network.',
        location: 'Shiprocket Sorting Facility - O’Hare, IL',
        timestamp: 'Today, 04:12 AM',
        completed: true,
        current: true
      },
      {
        id: '5',
        title: 'Out for Local Courier Delivery',
        description: 'Assigned to local driver in unmarked temperature-controlled vehicle.',
        location: 'Chicago Local Shiprocket Depot, IL',
        timestamp: 'Pending (Within 3-5 Days Window)',
        completed: false,
        current: false
      },
      {
        id: '6',
        title: '100% Safe & Insured Doorstep Delivery',
        description: 'Safe, secure & insured delivery with digital photo proof.',
        location: 'Chicago, IL 60611',
        timestamp: 'Pending',
        completed: false,
        current: false
      }
    ]
  },
  'AU-33419-EX': {
    orderNumber: 'AU-33419-EX',
    customerEmail: 'jordan.m@gmail.com',
    status: 'Out for Delivery',
    carrier: 'Shiprocket Priority Air Express',
    trackingCode: 'SR-US-334198820',
    estimatedDelivery: '3 - 5 Business Days (Delivering Today!)',
    destination: 'Austin, TX 78701, United States',
    items: [
      {
        name: PRODUCTS[1]?.name || 'Male Massager Toys Thrusting Stroker 360',
        stealthLabel: 'AURA 360 Thermal Personal Stroker Unit',
        qty: 1,
        price: PRODUCTS[1]?.price || 29.99,
        image: PRODUCTS[1]?.image || ''
      },
      {
        name: 'AURA Pure Crystal Botanical Cleansing Gel',
        stealthLabel: 'Hydrating Botanical Cleansing Gel (200ml)',
        qty: 2,
        price: 18.50,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=300'
      }
    ],
    stages: [
      {
        id: '1',
        title: 'Order Confirmed',
        description: 'Encrypted checkout under AW-RETAIL LOGISTICS.',
        location: 'AURA Central Warehouse, NV 89502',
        timestamp: '2 Days Ago, 09:00 AM',
        completed: true,
        current: false
      },
      {
        id: '2',
        title: 'Dispatched from US Warehouse',
        description: 'Item dispatched from 1045 Executive Pkwy, Reno, NV 89502.',
        location: 'AURA Warehouse #7, NV',
        timestamp: 'Yesterday, 11:20 AM',
        completed: true,
        current: false
      },
      {
        id: '3',
        title: 'In Transit via Shiprocket Express',
        description: 'En route to local distribution facility.',
        location: 'Shiprocket Hub - Austin, TX',
        timestamp: 'Today, 06:15 AM',
        completed: true,
        current: false
      },
      {
        id: '4',
        title: 'Out for Local Shiprocket Delivery',
        description: 'Courier driver on route to destination (3-5 business days target met).',
        location: 'Austin Downtown, TX',
        timestamp: 'Today, 08:30 AM',
        completed: true,
        current: true
      },
      {
        id: '5',
        title: '100% Safe & Secure Delivery',
        description: 'Package dropped safely at doorstep.',
        location: 'Austin, TX 78701',
        timestamp: 'Pending',
        completed: false,
        current: false
      }
    ]
  },
  'AU-77120-ST': {
    orderNumber: 'AU-77120-ST',
    customerEmail: 'taylor.s@outlook.com',
    status: 'Delivered',
    carrier: 'USPS Priority Stealth Ground',
    trackingCode: '94001118995600213',
    estimatedDelivery: 'Delivered Yesterday',
    destination: 'Seattle, WA 98101, United States',
    items: [
      {
        name: 'AURA Arc Reserve Ergonomic Dual Wand',
        stealthLabel: 'Precision Wellness Wand',
        qty: 1,
        price: 149.00,
        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=300'
      },
      {
        name: 'AURA Velvet Storage Pouch & Travel Bag',
        stealthLabel: 'Protective Travel Pouch',
        qty: 1,
        price: 24.50,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=300'
      }
    ],
    stages: [
      {
        id: '1',
        title: 'Order Confirmed',
        description: 'Verified under AW-RETAIL LOGISTICS.',
        location: 'Seattle, WA',
        timestamp: 'July 26, 2026',
        completed: true,
        current: false
      },
      {
        id: '2',
        title: 'Discreet Packing & Inspection',
        description: 'Neutral packaging complete.',
        location: 'Seattle Hub, WA',
        timestamp: 'July 27, 2026',
        completed: true,
        current: false
      },
      {
        id: '3',
        title: 'In Transit',
        description: 'Local ground transport.',
        location: 'Seattle, WA',
        timestamp: 'July 28, 2026',
        completed: true,
        current: false
      },
      {
        id: '4',
        title: 'Delivered to Porch / Box',
        description: 'Successfully delivered. Unbranded packaging.',
        location: 'Seattle, WA 98101',
        timestamp: 'July 29, 2026, 01:45 PM',
        completed: true,
        current: true
      }
    ]
  }
};

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [inputOrderNumber, setInputOrderNumber] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const [userOrders, setUserOrders] = useState<OrderDetails[]>([]);
  const [activeOrder, setActiveOrder] = useState<OrderDetails | null>(null);
  const [copied, setCopied] = useState(false);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [leaveAtDoor, setLeaveAtDoor] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [isSyncingRadar, setIsSyncingRadar] = useState(false);
  const [lastSyncSeconds, setLastSyncSeconds] = useState(3);

  // Live timer tick for last sync seconds
  React.useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setLastSyncSeconds((prev) => (prev >= 60 ? 1 : prev + 1));
    }, 2000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const handleSyncRadar = () => {
    setIsSyncingRadar(true);
    setTimeout(() => {
      setIsSyncingRadar(false);
      setLastSyncSeconds(0);
    }, 700);
  };

  const handleDownloadInvoice = () => {
    if (!activeOrder) return;

    const totalAmount = activeOrder.items.reduce(
      (acc, item) => acc + (item.price || 0) * (item.qty || 1),
      0
    );

    const invoiceHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice #${activeOrder.orderNumber} - AURA Wellness</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111827;
      background: #f9fafb;
      margin: 0;
      padding: 30px 15px;
    }
    .invoice-card {
      max-width: 780px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);
    }
    .actions-bar {
      max-width: 780px;
      margin: 0 auto 20px auto;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }
    .btn {
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      border: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }
    .btn-primary { background: #111827; color: #ffffff; }
    .btn-primary:hover { background: #1f2937; }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #111827;
      padding-bottom: 24px;
      margin-bottom: 30px;
    }
    .brand { font-size: 26px; font-weight: 800; letter-spacing: 2px; color: #111827; }
    .subbrand { font-size: 11px; text-transform: uppercase; color: #6b7280; letter-spacing: 1.5px; margin-top: 4px; }
    .inv-info { text-align: right; }
    .inv-title { font-size: 28px; font-weight: 300; margin: 0; letter-spacing: -0.5px; }
    .inv-num { font-family: monospace; font-size: 15px; font-weight: 700; color: #4b5563; margin-top: 4px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 30px; font-size: 13px; line-height: 1.6; }
    .box { background: #f9fafb; padding: 18px; border-radius: 12px; border: 1px solid #f3f4f6; }
    .box-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #6b7280; margin-bottom: 8px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 13px; }
    th { background: #111827; color: #ffffff; text-align: left; padding: 12px 16px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
    td { padding: 14px 16px; border-bottom: 1px solid #e5e7eb; }
    .text-right { text-align: right; }
    .tot-box { margin-left: auto; width: 300px; font-size: 13px; line-height: 2; }
    .tot-row { display: flex; justify-content: space-between; }
    .grand { font-size: 18px; font-weight: 800; border-top: 2px solid #111827; padding-top: 10px; margin-top: 10px; color: #111827; }
    .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; background: #dcfce7; color: #166534; font-size: 11px; font-weight: 700; font-family: monospace; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #6b7280; text-align: center; line-height: 1.6; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .actions-bar { display: none; }
      .invoice-card { border: none; box-shadow: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="actions-bar">
    <button class="btn btn-primary" onclick="window.print()">
      🖨️ Print / Save as PDF
    </button>
  </div>

  <div class="invoice-card">
    <div class="header">
      <div>
        <div class="brand">AURA WELLNESS</div>
        <div class="subbrand">Official Order Invoice & Packing Manifest</div>
      </div>
      <div class="inv-info">
        <h1 class="inv-title">INVOICE</h1>
        <div class="inv-num">#${activeOrder.orderNumber}</div>
      </div>
    </div>

    <div class="grid">
      <div class="box">
        <div class="box-title">Dispatch Origin (US Warehouse)</div>
        <strong>AURA Central Warehouse</strong><br />
        1045 Executive Parkway, Suite 400<br />
        Reno, NV 89502, United States<br />
        Logistics: <strong>Shiprocket Express</strong><br />
        Tracking: <strong>${activeOrder.trackingCode}</strong>
      </div>
      <div class="box">
        <div class="box-title">Recipient & Delivery Details</div>
        <strong>Email:</strong> ${activeOrder.customerEmail}<br />
        <strong>Destination:</strong> ${activeOrder.destination}<br />
        <strong>Billing Descriptor:</strong> <span class="badge">AW-RETAIL LOGISTICS</span><br />
        <strong>Order Status:</strong> ${activeOrder.status}
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Item Description</th>
          <th>Shipping Descriptor</th>
          <th class="text-right">Qty</th>
          <th class="text-right">Price</th>
          <th class="text-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${activeOrder.items
          .map(
            (item) => `
          <tr>
            <td><strong>${item.name}</strong></td>
            <td style="color: #6b7280; font-size: 11px; font-family: monospace;">"${
              item.stealthLabel || item.name
            }"</td>
            <td class="text-right">${item.qty || 1}</td>
            <td class="text-right">$${(item.price || 0).toFixed(2)}</td>
            <td class="text-right">$${(
              (item.price || 0) * (item.qty || 1)
            ).toFixed(2)}</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>

    <div class="tot-box">
      <div class="tot-row">
        <span>Subtotal</span>
        <span>$${totalAmount.toFixed(2)}</span>
      </div>
      <div class="tot-row">
        <span>Shiprocket 3-5 Day Express Delivery</span>
        <span style="color: #166534; font-weight: 700;">FREE</span>
      </div>
      <div class="tot-row grand">
        <span>Total Paid</span>
        <span>$${totalAmount.toFixed(2)}</span>
      </div>
    </div>

    <div class="footer">
      <p>Thank you for your order with AURA Wellness. This receipt is generated electronically for your records.</p>
      <p><strong>100% Privacy Guaranteed:</strong> All statement charges billed under neutral descriptor <i>AW-RETAIL LOGISTICS</i>.</p>
    </div>
  </div>
</body>
</html>
    `;

    const blob = new Blob([invoiceHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) {
      const link = document.createElement('a');
      link.href = url;
      link.download = `Invoice_${activeOrder.orderNumber}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Load user placed orders from localStorage whenever tracker opens
  React.useEffect(() => {
    if (!isOpen) return;

    try {
      const allOrdersRaw = localStorage.getItem('aura_all_placed_orders');
      const lastPlacedRaw = localStorage.getItem('aura_last_placed_order');

      let parsedList: OrderDetails[] = [];
      if (allOrdersRaw) {
        parsedList = JSON.parse(allOrdersRaw);
      } else if (lastPlacedRaw) {
        parsedList = [JSON.parse(lastPlacedRaw)];
      }

      setUserOrders(parsedList);

      if (lastPlacedRaw) {
        setActiveOrder(JSON.parse(lastPlacedRaw));
      } else if (parsedList.length > 0) {
        setActiveOrder(parsedList[0]);
      } else {
        setActiveOrder(SAMPLE_ORDERS['AU-98214-US']);
      }
    } catch (err) {
      console.error('Failed to load user orders:', err);
      setActiveOrder(SAMPLE_ORDERS['AU-98214-US']);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = inputOrderNumber.trim().toUpperCase();
    
    if (!query) {
      setSearchError('Please enter a valid order number (e.g. AU-98214-US)');
      return;
    }

    setIsSearching(true);
    setSearchError('');

    setTimeout(() => {
      setIsSearching(false);
      
      // Check user orders first
      const foundInUserOrders = userOrders.find(o => o.orderNumber.toUpperCase() === query);
      if (foundInUserOrders) {
        setActiveOrder(foundInUserOrders);
        return;
      }

      if (SAMPLE_ORDERS[query]) {
        setActiveOrder(SAMPLE_ORDERS[query]);
      } else {
        // Dynamic fallback order generator for any user typed code
        const generatedOrder: OrderDetails = {
          orderNumber: query.startsWith('AU-') ? query : `AU-${query}-US`,
          customerEmail: inputEmail || 'customer@aura-wellness.com',
          status: 'In Transit',
          carrier: 'FedEx Express Stealth Priority',
          trackingCode: `98214${Math.floor(100000 + Math.random() * 900000)}`,
          estimatedDelivery: 'Estimated in 1-2 Business Days',
          destination: 'Your Destination Address, US',
          items: [
            {
              name: PRODUCTS[0]?.name || 'AURA 12 Inch Dual Density Huge Silicone Dildo',
              stealthLabel: 'AURA Body Wellness Sculpture Module',
              qty: 1,
              price: PRODUCTS[0]?.price || 35.45,
              image: PRODUCTS[0]?.image || ''
            },
            {
              name: PRODUCTS[1]?.name || 'Male Massager Toys Thrusting Stroker 360',
              stealthLabel: 'AURA 360 Thermal Personal Stroker Unit',
              qty: 1,
              price: PRODUCTS[1]?.price || 29.99,
              image: PRODUCTS[1]?.image || ''
            }
          ],
          stages: [
            {
              id: '1',
              title: 'Order Confirmed & Payment Verified',
              description: 'Anonymous billing authorization processed under AW-RETAIL LOGISTICS.',
              location: 'AURA Regional Warehouse',
              timestamp: '12 Hours Ago',
              completed: true,
              current: false
            },
            {
              id: '2',
              title: 'Stealth Quality & Sanitize Inspection',
              description: 'Inspected, sanitized & packed in opaque double-walled brown box.',
              location: 'AURA Reno Hub, NV',
              timestamp: '8 Hours Ago',
              completed: true,
              current: false
            },
            {
              id: '3',
              title: 'In Transit - Regional Sorting Facility',
              description: 'Package en route via express stealth delivery truck.',
              location: 'Regional Sorting Facility',
              timestamp: '2 Hours Ago',
              completed: true,
              current: true
            },
            {
              id: '4',
              title: 'Out for Local Delivery',
              description: 'Scheduled for local courier drop-off.',
              location: 'Local Delivery Depot',
              timestamp: 'Pending',
              completed: false,
              current: false
            },
            {
              id: '5',
              title: 'Delivered Safely to Doorstep',
              description: '100% safe & insured doorstep delivery with photo proof.',
              location: 'Destination Address',
              timestamp: 'Pending',
              completed: false,
              current: false
            }
          ]
        };
        setActiveOrder(generatedOrder);
      }
    }, 400);
  };

  const handleCopyTracking = () => {
    if (!activeOrder) return;
    navigator.clipboard.writeText(activeOrder.trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = (code: string) => {
    setInputOrderNumber(code);
    setActiveOrder(SAMPLE_ORDERS[code]);
    setSearchError('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto custom-scrollbar">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-4xl bg-[#121218] border border-white/10 rounded-3xl shadow-2xl text-white overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Top Bar Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-[#16161F] shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-serif font-bold text-white tracking-wide flex items-center gap-2">
                  AURA Real-Time Order & Stealth Tracker
                </h2>
                <p className="text-xs text-neutral-400">
                  Track your unbranded shipment status & neutral billing details in real time
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
              title="Close Tracker"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Main Body */}
          <div className="p-4 sm:p-8 overflow-y-auto custom-scrollbar space-y-6 flex-1 bg-[#121218]">
            {/* Search Box & Quick Sample Orders */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    value={inputOrderNumber}
                    onChange={(e) => setInputOrderNumber(e.target.value)}
                    placeholder="Enter Order Number (e.g., AU-98214-US)"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors uppercase font-mono"
                  />
                </div>

                <div className="relative flex-1">
                  <input
                    type="email"
                    value={inputEmail}
                    onChange={(e) => setInputEmail(e.target.value)}
                    placeholder="Optional Email or Phone Number"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSearching}
                  className="py-3 px-6 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 active:scale-95 shrink-0 shadow-md shadow-amber-500/20"
                >
                  {isSearching ? (
                    <Clock className="w-4 h-4 animate-spin text-black" />
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      <span>Track Order</span>
                    </>
                  )}
                </button>
              </form>

              {searchError && (
                <div className="text-xs text-rose-400 flex items-center gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{searchError}</span>
                </div>
              )}

              {/* Sample Quick Lookup Chips & User Placed Orders */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5 text-[11px] text-neutral-400">
                {userOrders.length > 0 && (
                  <>
                    <span className="font-semibold text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Your Placed Orders:
                    </span>
                    {userOrders.map((usrOrd) => (
                      <button
                        key={usrOrd.orderNumber}
                        onClick={() => {
                          setInputOrderNumber(usrOrd.orderNumber);
                          setActiveOrder(usrOrd);
                          setSearchError('');
                        }}
                        className={`px-2.5 py-1 rounded-lg border font-mono transition-all flex items-center gap-1 ${
                          activeOrder?.orderNumber === usrOrd.orderNumber
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                            : 'bg-emerald-950/40 border-emerald-500/30 hover:bg-emerald-900/40 text-emerald-200'
                        }`}
                      >
                        <Check className="w-3 h-3 text-emerald-400" />
                        #{usrOrd.orderNumber} ({usrOrd.status})
                      </button>
                    ))}
                    <span className="text-neutral-600">|</span>
                  </>
                )}

                <span className="font-semibold text-neutral-300">Quick Test Samples:</span>
                <button
                  onClick={() => loadSample('AU-98214-US')}
                  className={`px-2.5 py-1 rounded-lg border font-mono transition-all ${
                    activeOrder?.orderNumber === 'AU-98214-US'
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-neutral-300'
                  }`}
                >
                  #AU-98214-US (In Transit)
                </button>
                <button
                  onClick={() => loadSample('AU-33419-EX')}
                  className={`px-2.5 py-1 rounded-lg border font-mono transition-all ${
                    activeOrder?.orderNumber === 'AU-33419-EX'
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-neutral-300'
                  }`}
                >
                  #AU-33419-EX (Out for Delivery)
                </button>
                <button
                  onClick={() => loadSample('AU-77120-ST')}
                  className={`px-2.5 py-1 rounded-lg border font-mono transition-all ${
                    activeOrder?.orderNumber === 'AU-77120-ST'
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-neutral-300'
                  }`}
                >
                  #AU-77120-ST (Delivered)
                </button>
              </div>
            </div>

            {/* Active Order Details Panel */}
            {activeOrder && (
              <div className="space-y-6">
                {/* Live Real-Time Radar Banner */}
                <div className="p-4 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-[#13201a] to-emerald-950/40 border border-emerald-500/40 space-y-3 relative overflow-hidden shadow-lg shadow-emerald-950/50">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 font-mono flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5 text-emerald-400" /> LIVE SATELLITE GPS RADAR ONLINE
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-neutral-400 font-mono">
                        Last Synced {lastSyncSeconds}s ago
                      </span>
                      <button
                        onClick={handleSyncRadar}
                        disabled={isSyncingRadar}
                        className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                      >
                        <RefreshCw className={`w-3 h-3 ${isSyncingRadar ? 'animate-spin' : ''}`} />
                        {isSyncingRadar ? 'Syncing Radar...' : 'Sync Live Radar'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                    <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/10">
                      <span className="text-neutral-500 text-[9px] block uppercase font-sans">Shiprocket Express</span>
                      <span className="text-emerald-300 font-bold">I-80 Highway Transit</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/10">
                      <span className="text-neutral-500 text-[9px] block uppercase font-sans">GPS Lock Signal</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Wifi className="w-3 h-3 text-emerald-400" /> 100% Locked (Live)
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/10">
                      <span className="text-neutral-500 text-[9px] block uppercase font-sans">Dispatch Origin</span>
                      <span className="text-neutral-200 truncate block">US Warehouse, NV 89502</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/10">
                      <span className="text-neutral-500 text-[9px] block uppercase font-sans">Target Window</span>
                      <span className="text-amber-300 font-bold">3 - 5 Business Days</span>
                    </div>
                  </div>
                </div>

                {/* Summary Header Card */}
                <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#1c182c] via-[#141220] to-[#121218] border border-white/10 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-neutral-400 font-mono">ORDER NUMBER</span>
                        <span className="text-sm font-mono font-bold text-amber-300">
                          #{activeOrder.orderNumber}
                        </span>
                      </div>
                      <div className="text-xs text-neutral-300 mt-1 flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Destination: {activeOrder.destination}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={handleDownloadInvoice}
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-amber-400 hover:text-black text-white text-xs font-bold border border-white/20 transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                        title="Download or Print PDF Order Invoice"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Download Invoice</span>
                      </button>

                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                          activeOrder.status === 'Delivered'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : activeOrder.status === 'Out for Delivery'
                            ? 'bg-amber-400/10 border-amber-400/30 text-amber-300 animate-pulse'
                            : 'bg-purple-500/10 border-purple-500/30 text-purple-300'
                        }`}
                      >
                        {activeOrder.status}
                      </span>
                    </div>
                  </div>

                  {/* Key Info Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <span className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block">
                        Estimated Arrival Date
                      </span>
                      <div className="text-white font-bold flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-amber-400" />
                        <span>{activeOrder.status === 'Delivered' ? 'Delivered Successfully' : activeOrder.status === 'Out for Delivery' ? 'Arriving Today (By 7:00 PM)' : '3 - 5 Business Days (Aug 2 - Aug 4)'}</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <span className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block">
                        Logistics Carrier
                      </span>
                      <div className="text-amber-300 font-bold flex items-center gap-1.5 truncate">
                        <Truck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">Shiprocket Express Logistics</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                      <span className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block">
                        Shiprocket Tracking AWB
                      </span>
                      <div className="flex items-center justify-between text-amber-300 font-mono font-bold">
                        <span>{activeOrder.trackingCode}</span>
                        <button
                          onClick={handleCopyTracking}
                          className="p-1 hover:text-white transition-colors cursor-pointer"
                          title="Copy Tracking Number"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-neutral-400" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* US Warehouse Dispatch Status Callout */}
                  <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300 space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="font-bold text-white uppercase tracking-wider text-[11px]">
                          Warehouse Dispatch Status: <span className="text-emerald-400">DISPATCHED & INSPECTED</span>
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold uppercase tracking-wider border border-emerald-500/30">
                        Shiprocket Air-Express Ready
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono text-neutral-300 pt-1 border-t border-emerald-500/20">
                      <div>
                        <span className="text-neutral-500 text-[9px] block uppercase font-sans">Dispatch Origin</span>
                        <span className="text-white font-medium">AURA Central Warehouse, NV 89502</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 text-[9px] block uppercase font-sans">QC Inspection & Packaging</span>
                        <span className="text-emerald-300 font-medium">100% Passed (Double-Walled Box)</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 text-[9px] block uppercase font-sans">Courier Handover</span>
                        <span className="text-amber-300 font-medium">Shiprocket Express Truck #812</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ShipRocket Visual Step-By-Step Progress Timeline Stepper */}
                <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-b from-[#181824] to-[#121218] border border-amber-400/20 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-amber-400/20 text-amber-300 font-bold font-mono text-xs flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-amber-400" /> SHIPROCKET DELIVERY PROCESS
                      </div>
                      <span className="text-xs text-neutral-300 font-bold hidden sm:inline">Visual Step-By-Step Timeline</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-amber-300 font-mono font-bold block">
                        Estimated Delivery: {activeOrder.status === 'Delivered' ? 'Completed' : activeOrder.status === 'Out for Delivery' ? 'Today' : '3 - 5 Business Days'}
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Progress Bar Stepper */}
                  <div className="space-y-4">
                    {/* Stepper Nodes */}
                    <div className="grid grid-cols-5 gap-1 sm:gap-2 text-center text-[10px] sm:text-xs">
                      {/* Step 1 */}
                      <div className="space-y-1.5">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full bg-emerald-500 text-black border-2 border-emerald-400 flex items-center justify-center font-bold shadow-md shadow-emerald-500/20">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <span className="font-bold text-emerald-300 block leading-tight">1. Order Confirmed</span>
                        <span className="text-[9px] text-neutral-400 hidden sm:block">AW-RETAIL Verified</span>
                      </div>

                      {/* Step 2 */}
                      <div className="space-y-1.5">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full bg-emerald-500 text-black border-2 border-emerald-400 flex items-center justify-center font-bold shadow-md shadow-emerald-500/20">
                          <Building2 className="w-4 h-4 stroke-[2.5]" />
                        </div>
                        <span className="font-bold text-emerald-300 block leading-tight">2. Warehouse Dispatched</span>
                        <span className="text-[9px] text-neutral-400 hidden sm:block">Reno NV Warehouse</span>
                      </div>

                      {/* Step 3 */}
                      <div className="space-y-1.5">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center font-bold ${
                          activeOrder.status === 'In Transit' || activeOrder.status === 'Out for Delivery' || activeOrder.status === 'Delivered'
                            ? 'bg-amber-400 text-black border-2 border-amber-300 shadow-md shadow-amber-400/20'
                            : 'bg-white/5 border border-white/20 text-neutral-500'
                        }`}>
                          <Truck className="w-4 h-4" />
                        </div>
                        <span className={`font-bold block leading-tight ${
                          activeOrder.status === 'In Transit' || activeOrder.status === 'Out for Delivery' || activeOrder.status === 'Delivered'
                            ? 'text-amber-300'
                            : 'text-neutral-500'
                        }`}>3. Shiprocket In-Transit</span>
                        <span className="text-[9px] text-neutral-400 hidden sm:block">Express Courier</span>
                      </div>

                      {/* Step 4 */}
                      <div className="space-y-1.5">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center font-bold ${
                          activeOrder.status === 'Out for Delivery' || activeOrder.status === 'Delivered'
                            ? 'bg-amber-400 text-black border-2 border-amber-300 shadow-md shadow-amber-400/20 animate-pulse'
                            : 'bg-white/5 border border-white/20 text-neutral-500'
                        }`}>
                          <Navigation className="w-4 h-4" />
                        </div>
                        <span className={`font-bold block leading-tight ${
                          activeOrder.status === 'Out for Delivery' || activeOrder.status === 'Delivered'
                            ? 'text-amber-300'
                            : 'text-neutral-500'
                        }`}>4. Out for Delivery</span>
                        <span className="text-[9px] text-neutral-400 hidden sm:block">Local Courier Driver</span>
                      </div>

                      {/* Step 5 */}
                      <div className="space-y-1.5">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center font-bold ${
                          activeOrder.status === 'Delivered'
                            ? 'bg-emerald-500 text-black border-2 border-emerald-400 shadow-md shadow-emerald-500/20'
                            : 'bg-white/5 border border-white/20 text-neutral-500'
                        }`}>
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className={`font-bold block leading-tight ${
                          activeOrder.status === 'Delivered' ? 'text-emerald-300' : 'text-neutral-500'
                        }`}>5. Doorstep Arrival</span>
                        <span className="text-[9px] text-neutral-400 hidden sm:block">Insured Delivery</span>
                      </div>
                    </div>

                    {/* Animated Progress Track */}
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden p-0.5 border border-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-amber-300 rounded-full transition-all duration-700"
                        style={{
                          width: activeOrder.status === 'Delivered'
                            ? '100%'
                            : activeOrder.status === 'Out for Delivery'
                            ? '85%'
                            : activeOrder.status === 'In Transit'
                            ? '65%'
                            : '40%'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Real-time Detailed Timeline & Inspection Logs */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-amber-400" /> Shipment Timeline & Inspection Logs
                    </h3>
                    <span className="text-[11px] text-emerald-400 font-mono font-medium flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                      Live Real-Time Feed Active
                    </span>
                  </div>

                  {/* Vertical / Horizontal Timeline */}
                  <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                    {activeOrder.stages.map((stage, idx) => (
                      <div key={stage.id} className="relative group">
                        {/* Circle Marker */}
                        <div
                          className={`absolute -left-6 sm:-left-8 top-0.5 w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            stage.completed
                              ? 'bg-amber-400 border-amber-300 text-black shadow-md shadow-amber-400/30'
                              : stage.current
                              ? 'bg-purple-500 border-purple-400 text-white animate-pulse'
                              : 'bg-black border-white/20 text-neutral-600'
                          }`}
                        >
                          {stage.completed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <span className="text-[9px] font-bold">{idx + 1}</span>
                          )}
                        </div>

                        {/* Event Content */}
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4
                              className={`text-xs font-bold ${
                                stage.completed || stage.current
                                  ? 'text-white'
                                  : 'text-neutral-500'
                              }`}
                            >
                              {stage.title}
                            </h4>
                            <span className="text-[10px] text-neutral-400 font-mono">
                              {stage.timestamp}
                            </span>
                          </div>

                          <p
                            className={`text-xs ${
                              stage.completed || stage.current
                                ? 'text-neutral-300'
                                : 'text-neutral-500'
                            }`}
                          >
                            {stage.description}
                          </p>

                          <div className="text-[10px] text-neutral-500 flex items-center gap-1 font-mono pt-0.5">
                            <MapPin className="w-3 h-3 text-neutral-500 shrink-0" />
                            <span>{stage.location}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Items in Package (With Stealth Descriptors) */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-3 gap-2">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                        <Package className="w-4 h-4 text-purple-400" /> Package Contents ({activeOrder.items.length} Product{activeOrder.items.length > 1 ? 's' : ''}, {activeOrder.items.reduce((s, i) => s + (i.qty || 1), 0)} Total Unit{activeOrder.items.reduce((s, i) => s + (i.qty || 1), 0) > 1 ? 's' : ''})
                      </h3>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        All items securely bundled in 1 discrete unmarked US Warehouse box.
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-amber-300 block font-mono">
                        Package Value: ${activeOrder.items.reduce((sum, item) => sum + ((item.price || 0) * (item.qty || 1)), 0).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">
                        ✓ Fully Insured Delivery
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {activeOrder.items.map((item, index) => {
                      const itemQty = item.qty || 1;
                      const itemTotal = (item.price || 0) * itemQty;
                      return (
                        <div
                          key={index}
                          className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-4 hover:border-white/15 transition-all"
                        >
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-14 h-14 object-cover rounded-xl border border-white/10 shrink-0 bg-neutral-900"
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 text-purple-300">
                              <Package className="w-6 h-6" />
                            </div>
                          )}

                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                              <span className="px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 font-mono text-[10px] font-bold shrink-0">
                                Qty: {itemQty}
                              </span>
                            </div>
                            <div className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                              <span className="text-neutral-500">Shipping Descriptor:</span>
                              <span className="text-amber-300 font-mono text-[10px] bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                                "{item.stealthLabel || item.name}"
                              </span>
                            </div>
                          </div>

                          <div className="text-right text-xs shrink-0">
                            <div className="font-bold text-white font-mono">${itemTotal.toFixed(2)}</div>
                            <div className="text-[10px] text-neutral-500 font-mono">${item.price.toFixed(2)} ea</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Stealth Delivery Guarantee & Courier Preference Toggles */}
                <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-amber-500/10 border border-amber-400/30 space-y-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                        100% Stealth Packaging & Privacy Assurance
                      </h4>
                      <p className="text-[11px] text-neutral-300">
                        Box contains no mention of "AURA", "Adult", or product names. Exterior box only states neutral logistics code.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs">
                    <label className="flex items-center gap-2.5 cursor-pointer p-2.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all">
                      <input
                        type="checkbox"
                        checked={smsAlerts}
                        onChange={(e) => setSmsAlerts(e.target.checked)}
                        className="rounded bg-black border-white/30 text-amber-400 focus:ring-amber-400"
                      />
                      <span className="text-neutral-300 font-medium text-[11px]">
                        SMS Live Delivery Notifications
                      </span>
                    </label>

                    <label className="flex items-center gap-2.5 cursor-pointer p-2.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all">
                      <input
                        type="checkbox"
                        checked={leaveAtDoor}
                        onChange={(e) => setLeaveAtDoor(e.target.checked)}
                        className="rounded bg-black border-white/30 text-amber-400 focus:ring-amber-400"
                      />
                      <span className="text-neutral-300 font-medium text-[11px]">
                        Leave in Stealth Unbranded Outer Box
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 sm:p-5 border-t border-white/10 bg-[#16161F] shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Bank Statement Descriptor: <strong className="text-amber-300 font-mono">AW-RETAIL LOGISTICS</strong></span>
            </div>

            <button
              onClick={onClose}
              className="py-2 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-all"
            >
              Close Tracker
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
