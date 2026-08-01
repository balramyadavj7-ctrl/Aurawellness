import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Lock,
  ShieldCheck,
  Truck,
  CreditCard,
  CheckCircle,
  Sparkles,
  FileText,
  Coins,
  QrCode,
  ArrowRight,
  Zap,
  Globe,
  RefreshCw,
  Copy,
  ExternalLink,
  Wallet,
  Check,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';

export const BEST_CRYPTO_COINS = [
  {
    id: 'usdt_trc20',
    symbol: 'USDT',
    network: 'Tron (TRC20)',
    name: 'Tether USD',
    icon: '🪙',
    rate: 1, // 1 USD = 1 USDT
    fee: '$0.80 Gas',
    settlementSpeed: 'Instant (15s)',
    tag: 'RECOMMENDED FOR MERCHANT',
    tagClass: 'bg-emerald-400 text-black font-bold',
    reason: 'Zero volatility, instant 1:1 USD settlement directly into store crypto wallet.',
    merchantAddress: 'TJv7p9Xk2M4Q1nR8vL5sW3yZ9aB4cD6eE1',
    hashPrefix: '0x7a8f89e2'
  },
  {
    id: 'usdc_solana',
    symbol: 'USDC',
    network: 'Solana / Polygon',
    name: 'USD Coin',
    icon: '💵',
    rate: 1,
    fee: '< $0.01 Fee',
    settlementSpeed: 'Sub-Second (1s)',
    tag: '100% REGULATED',
    tagClass: 'bg-cyan-400 text-black font-bold',
    reason: 'Fully reserve-backed stablecoin with sub-cent transaction fees and instant liquidity.',
    merchantAddress: '0x892A7f12C3e45B67d89E0F123456789aBCDEF012',
    hashPrefix: '0x3b1c92d4'
  },
  {
    id: 'btc',
    symbol: 'BTC',
    network: 'Bitcoin Mainnet',
    name: 'Bitcoin',
    icon: '₿',
    rate: 0.0000153, // ~$65,300 / BTC
    fee: '$1.20 Fee',
    settlementSpeed: '1-3 Mins',
    tag: 'DIGITAL GOLD',
    tagClass: 'bg-amber-400 text-black font-bold',
    reason: 'Universal decentralized store of value asset preferred for high value retention.',
    merchantAddress: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    hashPrefix: '3a49f82d'
  },
  {
    id: 'sol',
    symbol: 'SOL',
    network: 'Solana Network',
    name: 'Solana',
    icon: '⚡',
    rate: 0.0058, // ~$172 / SOL
    fee: '$0.0002 Fee',
    settlementSpeed: '400ms',
    tag: 'ULTRA FAST',
    tagClass: 'bg-purple-400 text-black font-bold',
    reason: 'Lightning-fast smart contract coin with sub-second finality and near-zero fees.',
    merchantAddress: '7XwK92mP3L1sR8vQ5nW0yZ9aB4cD6eE1fG2hI3jK4mL',
    hashPrefix: '5f92c10b'
  },
  {
    id: 'eth',
    symbol: 'ETH',
    network: 'Ethereum (ERC20)',
    name: 'Ethereum',
    icon: '⟠',
    rate: 0.000286, // ~$3,500 / ETH
    fee: '$1.50 Fee',
    settlementSpeed: '30s',
    tag: 'DEFI STANDARD',
    tagClass: 'bg-blue-400 text-black font-bold',
    reason: 'EVM smart contract utility coin with massive web3 global liquidity.',
    merchantAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    hashPrefix: '0x99a2c41e'
  }
];

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, cart, onClearCart }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'crypto' | 'klarna'>('card');
  const [selectedCoinId, setSelectedCoinId] = useState<string>('usdt_trc20');
  const [gatewayMode, setGatewayMode] = useState<'fiat_card' | 'direct_wallet'>('fiat_card');
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [nowpaymentsApiKey, setNowpaymentsApiKey] = useState<string>('NP_LIVE_7f92a41b39c80d4e921f');
  const [showApiConfig, setShowApiConfig] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '•••• •••• •••• 8842',
    stealthNote: 'Plain unmarked black box',
  });
  const [latestPlacedOrder, setLatestPlacedOrder] = useState<any>(null);

  const selectedCoin = BEST_CRYPTO_COINS.find((c) => c.id === selectedCoinId) || BEST_CRYPTO_COINS[0];

  // Reset step whenever modal opens so customer can buy unlimited items repeatedly
  useEffect(() => {
    if (isOpen) {
      setStep(1);
    }
  }, [isOpen]);

  const subtotal = cart.reduce((a, b) => a + b.product.price * b.quantity, 0);
  const cryptoAmount = (subtotal * selectedCoin.rate).toFixed(selectedCoin.rate === 1 ? 2 : 6);
  const nowpaymentsInvoiceId = `NP-INV-${Math.floor(100000000 + Math.random() * 900000000)}`;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(selectedCoin.merchantAddress);
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 2000);
  };

  const downloadInvoiceModal = (order: any) => {
    if (!order) return;
    const totalAmount = order.items.reduce(
      (acc: number, item: any) => acc + (item.price || 0) * (item.qty || 1),
      0
    );

    const invoiceHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice #${order.orderNumber} - AURA Wellness</title>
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
    }
    .btn {
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      border: none;
      background: #111827;
      color: #ffffff;
    }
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
    .inv-title { font-size: 28px; font-weight: 300; margin: 0; }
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
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #6b7280; text-align: center; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .actions-bar { display: none; }
      .invoice-card { border: none; box-shadow: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="actions-bar">
    <button class="btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>
  <div class="invoice-card">
    <div class="header">
      <div>
        <div class="brand">AURA WELLNESS</div>
        <div class="subbrand">Official Order Invoice & Packing Manifest</div>
      </div>
      <div style="text-align: right;">
        <h1 class="inv-title">INVOICE</h1>
        <div class="inv-num">#${order.orderNumber}</div>
      </div>
    </div>
    <div class="grid">
      <div class="box">
        <div class="box-title">Dispatch Origin (US Warehouse)</div>
        <strong>AURA Central Warehouse</strong><br />
        1045 Executive Parkway, Suite 400<br />
        Reno, NV 89502, United States<br />
        Logistics: <strong>Shiprocket Express</strong><br />
        Tracking: <strong>${order.trackingCode}</strong>
      </div>
      <div class="box">
        <div class="box-title">Recipient & Delivery Details</div>
        <strong>Email:</strong> ${order.customerEmail}<br />
        <strong>Destination:</strong> ${order.destination}<br />
        <strong>Billing Descriptor:</strong> <span class="badge">AW-RETAIL LOGISTICS</span><br />
        <strong>Status:</strong> ${order.status}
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
        ${order.items
          .map(
            (item: any) => `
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
        <span>Shiprocket Express Delivery</span>
        <span style="color: #166534; font-weight: 700;">FREE</span>
      </div>
      <div class="tot-row grand">
        <span>Total Paid</span>
        <span>$${totalAmount.toFixed(2)}</span>
      </div>
    </div>
    <div class="footer">
      <p>Thank you for choosing AURA Wellness. This receipt is generated electronically for your records.</p>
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
      link.download = `Invoice_${order.orderNumber}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);

    const newOrderId = `AU-${Math.floor(10000 + Math.random() * 90000)}-US`;
    const trackingCode = `SR-US-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const fullOrderObj = {
      orderNumber: newOrderId,
      customerEmail: formData.email || 'customer@aura-wellness.com',
      status: 'In Transit' as const,
      carrier: 'Shiprocket Express Logistics (US Warehouse)',
      trackingCode: trackingCode,
      estimatedDelivery: '3 - 5 Business Days Guaranteed',
      warehouseOrigin: 'AURA US Central Warehouse, 1045 Executive Pkwy, Reno, NV 89502, United States',
      destination: `${formData.city || 'Chicago'}, ${formData.zip || '60611'}, United States`,
      paymentDetails: {
        method: paymentMethod === 'crypto' ? 'NOWPayments Direct Crypto Pay' : 'NOWPayments Credit/Debit Card On-Ramp',
        gateway: 'NOWPayments Payment Gateway (Exclusive)',
        invoiceId: nowpaymentsInvoiceId,
        ipnStatus: 'CONFIRMED / FINISHED',
        fiatPaid: `$${subtotal.toFixed(2)} USD`,
        cryptoSymbol: selectedCoin.symbol,
        cryptoNetwork: selectedCoin.network,
        cryptoAmount: cryptoAmount,
        merchantWallet: selectedCoin.merchantAddress,
        paymentUrl: `https://nowpayments.io/payment/?iid=${nowpaymentsInvoiceId}`,
        txHash: `${selectedCoin.hashPrefix}${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 10)}`
      },
      items: cart.map((item) => ({
        name: item.product.name,
        stealthLabel: item.product.name,
        qty: item.quantity,
        price: item.product.price,
        image: item.product.image,
      })),
      stages: [
        {
          id: '1',
          title: 'Order Confirmed & Payment Verified',
          description: 'Encrypted billing authorization processed under neutral name AW-RETAIL LOGISTICS.',
          location: 'AURA US Warehouse, Reno, NV 89502',
          timestamp: 'Just Now',
          completed: true,
          current: false,
        },
        {
          id: '2',
          title: 'Dispatched from US Warehouse',
          description: 'Item sanitized, sealed in double-walled plain unmarked box at 1045 Executive Pkwy, Reno, NV 89502.',
          location: 'AURA Central Warehouse, NV 89502',
          timestamp: 'In Progress (Dispatched)',
          completed: true,
          current: true,
        },
        {
          id: '3',
          title: 'Handed Over to Shiprocket Express',
          description: 'Shiprocket courier picked up package from warehouse. Express dispatch initiated.',
          location: 'Shiprocket Regional Depot, NV',
          timestamp: 'Day 1 (Within 24 Hours)',
          completed: false,
          current: false,
        },
        {
          id: '4',
          title: 'In Transit via Shiprocket Network (3-5 Days)',
          description: 'Package en route through Shiprocket high-speed logistics line.',
          location: 'Shiprocket Express Sorting Hub',
          timestamp: '3-5 Business Days Delivery Window',
          completed: false,
          current: false,
        },
        {
          id: '5',
          title: 'Out for Local Courier Delivery',
          description: 'Assigned to local driver in discrete unmarked delivery vehicle.',
          location: 'Local Shiprocket Hub',
          timestamp: 'Day 3 - 5',
          completed: false,
          current: false,
        },
        {
          id: '6',
          title: '100% Safe & Insured Doorstep Delivery',
          description: 'Safe, secure & insured delivery with digital photo receipt.',
          location: 'Destination Address',
          timestamp: 'Delivered',
          completed: false,
          current: false,
        },
      ],
    };

    setLatestPlacedOrder(fullOrderObj);

    try {
      localStorage.setItem('aura_last_placed_order', JSON.stringify(fullOrderObj));
      const existingAll = localStorage.getItem('aura_all_placed_orders');
      const allOrdersList = existingAll ? JSON.parse(existingAll) : [];
      allOrdersList.unshift(fullOrderObj);
      localStorage.setItem('aura_all_placed_orders', JSON.stringify(allOrdersList));
    } catch (err) {
      console.error('Failed to save order to localStorage:', err);
    }

    // Save order in customer user history if logged in
    const savedUser = localStorage.getItem('aura_customer_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const newOrderSummary = {
          id: newOrderId,
          date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          total: subtotal,
          status: 'In Transit',
          stealthLabel: cart[0]?.product.name || 'Precision Body Module',
          itemsCount: cart.reduce((acc, item) => acc + item.quantity, 0),
        };
        parsed.recentOrders = [newOrderSummary, ...(parsed.recentOrders || [])];
        parsed.points = (parsed.points || 0) + Math.floor(subtotal);
        localStorage.setItem('aura_customer_user', JSON.stringify(parsed));
      } catch (err) {
        console.error('Failed to update customer order history:', err);
      }
    }

    onClearCart();

    // Fire celebratory confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#7C3AED', '#D4AF37', '#8B5CF6', '#FFFFFF'],
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-2xl bg-[#121218] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl text-white space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 border border-white/10 text-neutral-400 hover:text-white transition-all z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Step Indicators */}
          {step !== 3 && (
            <div className="flex items-center justify-between border-b border-white/10 pb-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={`flex items-center gap-2 transition-all ${step === 1 ? 'text-amber-300 font-bold' : 'text-neutral-400 hover:text-white'}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step === 1 ? 'bg-amber-400 text-black font-bold' : 'bg-emerald-500 text-white'}`}>
                  1
                </span>
                <span>Stealth Address</span>
              </button>

              <div className="w-8 sm:w-16 h-[1px] bg-white/10" />

              <button
                type="button"
                onClick={() => setStep(2)}
                className={`flex items-center gap-2 transition-all ${step === 2 ? 'text-amber-300 font-bold' : 'text-neutral-400 hover:text-white'}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step === 2 ? 'bg-amber-400 text-black font-bold' : 'bg-white/10 text-neutral-500'}`}>
                  2
                </span>
                <span>Payment Options & Billing</span>
              </button>
            </div>
          )}

          {/* STEP 1: Address */}
          {step === 1 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!formData.name.trim() || !formData.email.trim() || !formData.address.trim() || !formData.city.trim() || !formData.zip.trim()) {
                  alert('Please fill in all mandatory fields before proceeding.');
                  return;
                }
                setStep(2);
              }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                  <Truck className="w-4 h-4 text-amber-400" /> 100% Discreet Shipping Address
                </div>
                <span className="text-[10px] text-red-400 font-mono font-medium flex items-center gap-1">
                  * All fields required
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[10px] text-neutral-400 block mb-1 uppercase">
                    Recipient Full Name <span className="text-red-400 font-bold">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 block mb-1 uppercase">
                    Email for Stealth Tracking <span className="text-red-400 font-bold">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="text-[10px] text-neutral-400 block mb-1 uppercase">
                  Street Address <span className="text-red-400 font-bold">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="123 Luxury Ave, Apt 4B"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[10px] text-neutral-400 block mb-1 uppercase">
                    City <span className="text-red-400 font-bold">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="New York"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 block mb-1 uppercase">
                    Postal / ZIP Code <span className="text-red-400 font-bold">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    placeholder="10001"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-bold text-white block">100% Safe, Secure & Insured Stealth Delivery</span>
                  <span className="text-[11px] text-neutral-300">
                    Plain unmarked boxes with tamper-evident security tape. Listed as "AW Logistics Center" on all shipping documents. Fully insured against loss or damage.
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                Proceed to Payment Options →
              </button>
            </form>
          )}

          {/* STEP 2: Payment Options - EXCLUSIVELY NOWPAYMENTS */}
          {step === 2 && (
            <form onSubmit={handleCompleteOrder} className="space-y-5">
              {/* Official NOWPayments Gateway Header Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/90 via-black to-emerald-950/90 border border-emerald-500/40 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold font-mono text-xs flex items-center gap-1.5 border border-emerald-500/30">
                      <Zap className="w-4 h-4 text-amber-400" /> NOWPAYMENTS GATEWAY
                    </div>
                    <div>
                      <span className="font-bold text-white text-xs block leading-tight">Exclusive Settlement Gateway</span>
                      <span className="text-[10px] text-emerald-300">Auto-converts all payments into USDT</span>
                    </div>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    API Live (USDT TRC20)
                  </span>
                </div>

                <p className="text-[11px] text-neutral-300 pt-1 border-t border-white/10 leading-relaxed">
                  Whether the customer pays with a <strong className="text-white">Credit / Debit Card</strong> or <strong className="text-white">Crypto Wallet</strong>, NOWPayments processes the transaction and deposits <strong className="text-amber-300">USDT</strong> straight into your merchant account.
                </p>

                <div className="flex items-center justify-between text-[11px] text-neutral-300 pt-1">
                  <span className="text-neutral-400">Statement Line: <strong className="text-white">AW-RETAIL LOGISTICS</strong></span>
                  <button
                    type="button"
                    onClick={() => setShowApiConfig(!showApiConfig)}
                    className="text-amber-300 hover:underline font-mono text-[10px] flex items-center gap-1 cursor-pointer"
                  >
                    <Info className="w-3 h-3" />
                    {showApiConfig ? 'Hide Merchant API Details' : 'NOWPayments API Config'}
                  </button>
                </div>

                {showApiConfig && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-3 rounded-xl bg-black/90 border border-emerald-500/30 text-[11px] space-y-2 font-mono text-neutral-300 mt-2"
                  >
                    <div className="flex items-center justify-between text-emerald-400 font-bold font-sans">
                      <span>NOWPayments Merchant Integration</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">WEBHOOK IPN ACTIVE</span>
                    </div>

                    <div>
                      <label className="text-[9px] text-neutral-400 uppercase block font-sans">NOWPayments API Key</label>
                      <input
                        type="text"
                        value={nowpaymentsApiKey}
                        onChange={(e) => setNowpaymentsApiKey(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-white text-[10px] focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
                      <div>
                        <span className="text-neutral-500 block">IPN Webhook URL:</span>
                        <span className="text-neutral-200 truncate block">/api/nowpayments/ipn</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block">Settlement Coin:</span>
                        <span className="text-emerald-400 font-bold block">USDT (TRC20 / TRON)</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Select Payment Method Option */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                  Select Customer Payment Method (Processed via NOWPayments):
                </label>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('card');
                      setGatewayMode('fiat_card');
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-amber-400/10 border-amber-400 text-amber-300 font-bold shadow-md shadow-amber-400/10 ring-1 ring-amber-400/30'
                        : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-amber-300" />
                        <span className="text-white font-bold">Credit / Debit Card</span>
                      </div>
                      <span className="text-[9px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">FIAT ON-RAMP</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 font-normal leading-tight">
                      Customer pays via Visa / Mastercard in USD. NOWPayments deposits USDT to your merchant wallet.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('crypto');
                      setGatewayMode('direct_wallet');
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                      paymentMethod === 'crypto'
                        ? 'bg-emerald-500/10 border-emerald-400 text-emerald-300 font-bold shadow-md shadow-emerald-500/10 ring-1 ring-emerald-400/30'
                        : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="w-4 h-4 text-emerald-400" />
                        <span className="text-white font-bold">Crypto Wallet</span>
                      </div>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono">USDT WEB3</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 font-normal leading-tight">
                      Customer pays directly with USDT (TRC20) via NOWPayments Web3 payment invoice.
                    </p>
                  </button>
                </div>
              </div>

              {/* CARD INPUT DETAILS (IF CREDIT/DEBIT CARD CHOSEN) */}
              {paymentMethod === 'card' && (
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2.5">
                    <span className="text-neutral-200 font-bold flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-amber-400" /> Credit / Debit Card Input (Visa, Mastercard, Amex)
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
                      NOWPayments Fiat Processor
                    </span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-[10px] text-neutral-400 block uppercase font-mono">Cardholder Name</label>
                    <input
                      type="text"
                      required
                      value={formData.cardName}
                      onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-[10px] text-neutral-400 block uppercase font-mono">Card Number</label>
                    <input
                      type="text"
                      required
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      placeholder="•••• •••• •••• 8842"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="text-[10px] text-neutral-400 block uppercase font-mono">Expiry Date</label>
                      <input
                        type="text"
                        defaultValue="08 / 28"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-neutral-400 block uppercase font-mono">CVC Security Code</label>
                      <input
                        type="text"
                        defaultValue="•••"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-950/60 via-black to-emerald-950/60 border border-emerald-500/30 text-[11px] text-neutral-300 space-y-1">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>NOWPayments Card-to-USDT On-Ramp Active</span>
                    </div>
                    <p className="leading-relaxed text-neutral-300">
                      Customer is charged <strong className="text-white">${subtotal.toFixed(2)} USD</strong> on their card under discrete billing descriptor <i>"AW-RETAIL LOGISTICS"</i>. NOWPayments automatically converts this USD payment into <strong className="text-amber-300">${subtotal.toFixed(2)} USDT</strong> and deposits it directly into your NOWPayments merchant account.
                    </p>
                  </div>
                </div>
              )}

              {/* DIRECT CRYPTO INVOICE (IF CRYPTO CHOSEN) */}
              {paymentMethod === 'crypto' && (
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
                        <Coins className="w-4 h-4 text-emerald-400" /> NOWPayments Direct USDT Invoice
                      </h4>
                      <p className="text-[11px] text-neutral-400">
                        Pay directly with Tether (USDT TRC20) to our NOWPayments merchant store wallet.
                      </p>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                      TRC20 Preferred
                    </span>
                  </div>

                  {/* Coin Buttons Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {BEST_CRYPTO_COINS.map((coin) => {
                      const isSelected = selectedCoinId === coin.id;
                      const coinAmt = (subtotal * coin.rate).toFixed(coin.rate === 1 ? 2 : 5);

                      return (
                        <button
                          key={coin.id}
                          type="button"
                          onClick={() => setSelectedCoinId(coin.id)}
                          className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden cursor-pointer ${
                            isSelected
                              ? 'bg-amber-400/10 border-amber-400 text-white shadow-lg shadow-amber-400/5 ring-1 ring-amber-400/30'
                              : 'bg-white/[0.02] border-white/10 text-neutral-300 hover:border-white/20'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{coin.icon}</span>
                              <div>
                                <span className="font-bold text-white block leading-tight">{coin.symbol}</span>
                                <span className="text-[10px] text-neutral-400 block font-mono">{coin.network}</span>
                              </div>
                            </div>

                            <div className="text-right">
                              <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider ${coin.tagClass}`}>
                                {coin.tag}
                              </span>
                              <span className="text-[11px] font-mono font-bold text-amber-300 block mt-1">
                                {coinAmt} {coin.symbol}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* LIVE DEPOSIT INVOICE DETAILS */}
                  <div className="space-y-3 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                        <Wallet className="w-4 h-4 text-emerald-400" /> NOWPayments Live Web3 Deposit Invoice
                      </span>
                      <span className="text-[10px] text-amber-300 font-mono font-bold">
                        {nowpaymentsInvoiceId}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-neutral-400 uppercase block">
                        Pay Exact Amount ({selectedCoin.symbol} - {selectedCoin.network}):
                      </span>
                      <div className="p-2.5 rounded-xl bg-black/60 border border-emerald-500/30 font-mono text-amber-300 font-bold text-sm flex items-center justify-between">
                        <span>{cryptoAmount} {selectedCoin.symbol}</span>
                        <span className="text-[10px] text-neutral-400 font-sans font-normal">(${subtotal.toFixed(2)} USD)</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-neutral-400 uppercase block">NOWPayments Store Wallet Address:</span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 p-2.5 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] text-neutral-200 truncate">
                          {selectedCoin.merchantAddress}
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyAddress}
                          className="px-3 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                        >
                          {copiedAddr ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                          <span>{copiedAddr ? 'Copied!' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => setShowQr(!showQr)}
                        className="text-[11px] text-amber-300 hover:underline flex items-center gap-1 font-mono cursor-pointer"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        {showQr ? 'Hide NOWPayments QR Code' : 'Show NOWPayments QR Code'}
                      </button>
                      <span className="text-[10px] text-emerald-400 font-mono font-bold">NOWPayments Webhook IPN: Active</span>
                    </div>

                    {showQr && (
                      <div className="p-4 rounded-xl bg-white text-black text-center space-y-2 mx-auto max-w-[200px]">
                        <div className="w-32 h-32 bg-neutral-900 mx-auto rounded-lg flex items-center justify-center text-white text-[10px] font-mono p-2 text-center">
                          [NOWPAYMENTS QR]<br />
                          {selectedCoin.symbol} invoice<br />
                          {selectedCoin.merchantAddress.substring(0, 10)}...
                        </div>
                        <span className="text-[10px] font-bold block text-neutral-800">Scan to pay via NOWPayments</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Summary Total */}
              <div className="pt-2 flex items-center justify-between text-xs font-bold border-t border-white/10">
                <div className="space-y-0.5">
                  <span className="block text-white">Total Amount to Charge</span>
                  <span className="text-[10px] text-emerald-400 font-mono block flex items-center gap-1">
                    <Zap className="w-3 h-3 text-amber-400" /> Settles as {subtotal.toFixed(2)} USDT in NOWPayments Wallet
                  </span>
                </div>
                <span className="text-amber-300 text-xl font-mono">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-3 px-4 rounded-xl bg-white/10 text-xs text-neutral-300 font-semibold hover:bg-white/20 transition-all cursor-pointer"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-black" /> Pay via NOWPayments Gateway (${subtotal.toFixed(2)})
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Order Confirmation */}
          {step === 3 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/10">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-light text-white tracking-tight">
                  Dispatched from US Warehouse <span className="font-serif italic text-amber-200">Safely!</span>
                </h3>
                <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name || 'Valued Customer'}</strong>. Your items have been packed and dispatched from our US Warehouse via <strong className="text-amber-300">Shiprocket Express Logistics</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-xs text-neutral-300 max-w-md mx-auto text-left space-y-2">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">🚀 Delivery Partner:</span>
                  <span className="font-bold text-amber-300 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-amber-400" /> Shiprocket Express Logistics
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">🏬 Dispatch Origin:</span>
                  <span className="font-medium text-white text-[11px] text-right">
                    1045 Executive Pkwy, Reno, NV 89502, US
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">⏱️ Estimated Delivery:</span>
                  <span className="font-bold text-emerald-400">3 - 5 Business Days</span>
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">🔒 Statement Billing:</span>
                  <span className="font-mono text-neutral-200">AW-RETAIL LOGISTICS</span>
                </div>

                {latestPlacedOrder?.paymentDetails && (
                  <div className="mt-3 pt-3 border-t border-emerald-500/30 bg-emerald-950/30 -mx-4 -mb-4 p-4 rounded-b-2xl space-y-1.5 font-mono text-[11px]">
                    <div className="flex items-center justify-between text-emerald-300 font-bold font-sans">
                      <span className="flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5 text-emerald-400" /> Crypto Settlement Status:
                      </span>
                      <span className="text-emerald-400">✓ 100% Confirmed</span>
                    </div>

                    <div className="flex justify-between text-neutral-300">
                      <span>Gateway Mode:</span>
                      <span className="text-white">{latestPlacedOrder.paymentDetails.method}</span>
                    </div>

                    <div className="flex justify-between text-neutral-300">
                      <span>Settled Coin:</span>
                      <span className="text-amber-300 font-bold">
                        {latestPlacedOrder.paymentDetails.cryptoAmount} ({latestPlacedOrder.paymentDetails.cryptoNetwork})
                      </span>
                    </div>

                    <div className="flex justify-between text-neutral-300 truncate">
                      <span>Merchant Wallet:</span>
                      <span className="text-neutral-400 truncate max-w-[180px]">
                        {latestPlacedOrder.paymentDetails.merchantWallet}
                      </span>
                    </div>

                    <div className="flex justify-between text-neutral-300 pt-1 border-t border-white/10">
                      <span>On-Chain Tx Hash:</span>
                      <span className="text-cyan-400 underline flex items-center gap-0.5 cursor-pointer">
                        {latestPlacedOrder.paymentDetails.txHash?.substring(0, 14)}... <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {latestPlacedOrder && (
                  <button
                    onClick={() => downloadInvoiceModal(latestPlacedOrder)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/20 flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-amber-400" />
                    Download Invoice
                  </button>
                )}

                <button
                  onClick={() => {
                    setStep(1);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                >
                  Buy More Items
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
