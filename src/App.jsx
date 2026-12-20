import React, { useState, useMemo, useRef } from 'react';
import {
  ShoppingBag,
  ShoppingCart,
  Search,
  Home,
  Sparkles,
  Check,
  X,
  Plus,
  Minus,
  AlertTriangle,
  Heart,
  Trash2,
  ArrowRight,
  Store,
} from 'lucide-react';

// ==========================================
// 1. CONSTANTS & PRODUCT CATALOG
// ==========================================
const KHR_RATE = 4100;

const PRODUCTS = [
  { id: 1, name: 'Bear Mini Bag', nameKm: 'កាតាបខ្លាឃ្មុំ Bear Mini', category: 'Mini', price: 12.50, color: '#FDE68A', accent: '#D97706' },
  { id: 2, name: 'Daisy Tote', nameKm: 'កាបូបផ្កា Daisy Tote', category: 'Tote', price: 10.00, color: '#DCFCE7', accent: '#16A34A' },
  { id: 3, name: 'Cat Plush Bag', nameKm: 'កាតាបឆ្មា Cat Plush', category: 'Crossbody', price: 15.00, color: '#FCE7F3', accent: '#EC4899' },
  { id: 4, name: 'Bunny Crossbody', nameKm: 'កាបូបទន្សាយ Bunny', category: 'Crossbody', price: 14.00, color: '#EDE9FE', accent: '#7C3AED' },
  { id: 5, name: 'Pastel Backpack', nameKm: 'កាតាបសិស្ស Pastel', category: 'Backpack', price: 19.50, color: '#DBEAFE', accent: '#2563EB' },
  { id: 6, name: 'Mini Bow Handbag', nameKm: 'កាបូបយួរដៃ Mini Bow', category: 'Mini', price: 13.00, color: '#FFE4E6', accent: '#E11D48' },
  { id: 7, name: 'Cloud Soft Tote', nameKm: 'កាបូបពពក Cloud Tote', category: 'Tote', price: 11.50, color: '#F1F5F9', accent: '#475569' },
  { id: 8, name: 'Peach Daypack', nameKm: 'កាតាបស្ពាយ Peach', category: 'Backpack', price: 18.00, color: '#FFEDD5', accent: '#EA580C' },
];

const CATEGORIES = [
  { id: 'All', label: 'ទាំងអស់' },
  { id: 'Backpack', label: 'កាតាបស្ពាយ' },
  { id: 'Tote', label: 'កាបូបកាន់' },
  { id: 'Crossbody', label: 'កាតាបចំហៀង' },
  { id: 'Mini', label: 'កាបូបតូច' },
];

// ==========================================
// 2. CUSTOM SVG COMPONENTS
// ==========================================

/**
 * Cute minimal bag SVG illustration based on category and pastel colors.
 */
function BagIllustration({ category, bg = '#FCE7F3', accent = '#EC4899', className = 'w-full h-full' }) {
  if (category === 'Backpack') {
    return (
      <svg viewBox="0 0 120 120" className={className}>
        <rect x="46" y="16" width="28" height="20" rx="10" fill="none" stroke={accent} strokeWidth="6" />
        <rect x="26" y="28" width="68" height="72" rx="26" fill={bg} stroke="#fff" strokeWidth="3" />
        <rect x="38" y="64" width="44" height="24" rx="10" fill="#fff" fillOpacity="0.75" />
        <circle cx="48" cy="50" r="3.5" fill="#334155" />
        <circle cx="72" cy="50" r="3.5" fill="#334155" />
        <path d="M55 54 Q60 59 65 54" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (category === 'Tote') {
    return (
      <svg viewBox="0 0 120 120" className={className}>
        <path d="M40 44 C40 16, 80 16, 80 44" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
        <path d="M24 44 L96 44 L89 96 Q87 104 80 104 L40 104 Q33 104 31 96 Z" fill={bg} stroke="#fff" strokeWidth="3" />
        <circle cx="48" cy="70" r="3.5" fill="#334155" />
        <circle cx="72" cy="70" r="3.5" fill="#334155" />
        <path d="M55 75 Q60 80 65 75" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className={className}>
      <path d="M28 50 Q60 10 92 50" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="4 3" strokeLinecap="round" />
      <rect x="22" y="48" width="76" height="50" rx="20" fill={bg} stroke="#fff" strokeWidth="3" />
      <circle cx="60" cy="74" r="6" fill="#fff" />
      <circle cx="60" cy="74" r="3" fill={accent} />
      <circle cx="44" cy="62" r="3" fill="#334155" />
      <circle cx="76" cy="62" r="3" fill="#334155" />
    </svg>
  );
}

/**
 * Deterministic crisp KHQR-style Demo QR Code SVG.
 */
function DemoQRCode() {
  const size = 21;
  const rects = useMemo(() => {
    const items = [];
    const isFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        let fill = false;
        if (isFinder(r, c)) {
          const lr = r >= size - 7 ? r - (size - 7) : r;
          const lc = c >= size - 7 ? c - (size - 7) : c;
          fill = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
        } else {
          fill = (r * 17 + c * 31 + r * c) % 7 < 3;
        }
        if (fill) {
          items.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0f172a" />);
        }
      }
    }
    return items;
  }, []);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full" shapeRendering="crispEdges">
      {rects}
    </svg>
  );
}

// ==========================================
// 3. MAIN APPLICATION COMPONENT
// ==========================================
export default function App() {
  // Navigation & Filters
  const [activeTab, setActiveTab] = useState('shop'); // 'shop' | 'shelf'
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Store State
  const [cart, setCart] = useState([]);
  const [shelf, setShelf] = useState([]);

  // Overlays & Feedback
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [badgePop, setBadgePop] = useState(false);

  const toastTimerRef = useRef(null);
  const productsRef = useRef(null);

  // Derived Values
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchQ = p.name.toLowerCase().includes(q) || p.nameKm.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeCategory, searchQuery]);

  const totalQty = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const totalUsd = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  const totalKhr = useMemo(() => Math.round(totalUsd * KHR_RATE), [totalUsd]);

  // Helpers
  const showToast = (message) => {
    setToast({ visible: true, message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2000);
  };

  const triggerBadgePop = () => {
    setBadgePop(false);
    requestAnimationFrame(() => setBadgePop(true));
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart Actions
  const addToCart = (product, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    triggerBadgePop();
    showToast(`បានដាក់ "${product.nameKm}" ចូលកន្ត្រក`);
    if (openDrawer) setIsCartOpen(true);
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
    triggerBadgePop();
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    triggerBadgePop();
  };

  // Checkout Flow
  const openQrCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setIsQrOpen(true);
  };

  const confirmDemoPayment = () => {
    const ownedAt = new Date().toLocaleDateString();
    const newItems = [];
    cart.forEach((item) => {
      for (let i = 0; i < item.qty; i++) {
        newItems.push({ ...item, ownedAt, uid: `${item.id}-${Date.now()}-${i}` });
      }
    });
    setShelf((prev) => [...newItems, ...prev]);
    setCart([]);
    setIsQrOpen(false);
    setIsSuccessOpen(true);
  };

  const goToShelfAfterSuccess = () => {
    setIsSuccessOpen(false);
    switchTab('shelf');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-700 font-sans antialiased selection:bg-pink-100 selection:text-pink-600">
      {/* Inline Keyframes for gentle float, pop, and fade */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fadeUp 0.28s ease-out forwards; }
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float { animation: floatGentle 4s ease-in-out infinite; }
        @keyframes popBadge {
          0% { transform: scale(1); }
          40% { transform: scale(1.32); }
          100% { transform: scale(1); }
        }
        .animate-pop { animation: popBadge 0.32s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ===================================== */}
      {/* TOP NAVIGATION BAR (Responsive)       */}
      {/* ===================================== */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => switchTab('shop')}
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] border border-pink-200 flex items-center justify-center text-pink-500">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h1 className="text-base font-bold text-slate-800 leading-none">KawaiiBag</h1>
              <p className="text-[10px] text-slate-500 mt-0.5">ហាងកាតាប Cuteៗ</p>
            </div>
          </button>

          {/* Desktop Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ស្វែងរកកាតាប cuteៗ... (Search bags)"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100/80 border border-transparent focus:border-pink-300 focus:bg-white text-xs outline-none transition"
              />
            </div>
          </div>

          {/* Desktop Menu Links + Cart Button */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => switchTab('shop')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                activeTab === 'shop'
                  ? 'bg-[#FDF2F8] text-[#EC4899]'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              ហាង / Shop
            </button>
            <button
              onClick={() => switchTab('shelf')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition flex items-center gap-1.5 ${
                activeTab === 'shelf'
                  ? 'bg-[#FDF2F8] text-[#EC4899]'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>ទូកាតាប / My Shelf</span>
              <span className="px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px]">
                {shelf.length}
              </span>
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative ml-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-2 transition active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>កន្ត្រក</span>
              <span
                className={`px-1.5 py-0.5 rounded-full bg-[#EC4899] text-white text-[10px] font-bold ${
                  badgePop ? 'animate-pop' : ''
                }`}
              >
                {totalQty}
              </span>
            </button>
          </nav>

          {/* Mobile Quick Cart Icon */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="md:hidden relative w-10 h-10 rounded-full bg-[#FDF2F8] text-[#EC4899] flex items-center justify-center"
            aria-label="Open Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalQty > 0 && (
              <span
                className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EC4899] text-white text-[10px] font-bold flex items-center justify-center ${
                  badgePop ? 'animate-pop' : ''
                }`}
              >
                {totalQty}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      <div
        className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-medium shadow-lg transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
          toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
        <span>{toast.message}</span>
      </div>

      {/* ===================================== */}
      {/* MAIN CONTENT                          */}
      {/* ===================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
        {/* ---------- TAB 1: SHOP (ហាង) ---------- */}
        {activeTab === 'shop' && (
          <section className="animate-fade-up space-y-6">
            {/* Mobile Search Bar */}
            <div className="md:hidden relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ស្វែងរកកាតាប... (Search)"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs outline-none focus:border-pink-300 transition"
              />
            </div>

            {/* Clean Minimal Hero Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-[#FDF2F8] via-white to-purple-50 border border-pink-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2.5 text-center sm:text-left max-w-lg">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-pink-200 text-[#EC4899] text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  New Cute Collection
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 leading-tight">
                  កាតាប Cuteៗ សាមញ្ញតែស្អាត
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  ជ្រើសរើសកាតាបដែលអ្នកស្រលាញ់ ដាក់ចូលកន្ត្រក រួចសាកល្បងទូទាត់តាមរយៈ QR Code Demo។
                </p>
                <div className="pt-1 flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                  <button
                    onClick={() => productsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-5 py-2.5 rounded-full bg-[#EC4899] hover:bg-pink-600 text-white text-xs font-semibold shadow-sm transition active:scale-95 flex items-center gap-1.5"
                  >
                    មើលកាតាបទាំងអស់
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => switchTab('shelf')}
                    className="px-5 py-2.5 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
                  >
                    ទូកាតាបរបស់ខ្ញុំ
                  </button>
                </div>
              </div>
              <div className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 animate-float">
                <BagIllustration category="Crossbody" bg="#FCE7F3" accent="#EC4899" />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500">{filteredProducts.length} ម៉ូដ</p>
            </div>

            {/* Responsive Product Grid: 2 cols mobile, 3 tablet, 4 desktop */}
            <div
              ref={productsRef}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5"
            >
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-100 p-3 sm:p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="h-32 sm:h-40 rounded-xl p-3 flex items-center justify-center"
                      style={{ backgroundColor: `${product.color}55` }}
                    >
                      <BagIllustration
                        category={product.category}
                        bg={product.color}
                        accent={product.accent}
                      />
                    </div>
                    <div className="mt-3 space-y-0.5">
                      <p className="text-[10px] font-semibold text-slate-400 uppercase">
                        {product.category}
                      </p>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-1">
                        {product.nameKm}
                      </h3>
                      <p className="text-sm font-bold text-[#EC4899] pt-0.5">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => addToCart(product, false)}
                      className="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition active:scale-95"
                    >
                      ដាក់កន្ត្រក
                    </button>
                    <button
                      onClick={() => addToCart(product, true)}
                      className="py-2 rounded-xl bg-[#EC4899] hover:bg-pink-600 text-white text-[11px] font-semibold transition active:scale-95"
                    >
                      ទិញ
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ---------- TAB 2: MY SHELF (ទូកាតាប) ---------- */}
        {activeTab === 'shelf' && (
          <section className="animate-fade-up space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#EC4899]" />
                  <span>ទូកាតាបរបស់ខ្ញុំ (My Shelf)</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  កាតាបដែលអ្នកបានទិញពីការទូទាត់ QR Code Demo នឹងត្រូវរក្សាទុកនៅទីនេះ។
                </p>
              </div>
              <button
                onClick={() => switchTab('shop')}
                className="self-start sm:self-auto px-4 py-2 rounded-full bg-[#FDF2F8] text-[#EC4899] text-xs font-semibold hover:bg-pink-100 transition flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>ទិញបន្ថែម</span>
              </button>
            </div>

            {shelf.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-2">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#FDF2F8] text-[#EC4899] flex items-center justify-center">
                  <Store className="w-7 h-7" />
                </div>
                <p className="text-sm font-bold text-slate-700 pt-1">ទូកាតាបរបស់អ្នកនៅទទេ</p>
                <p className="text-xs text-slate-500">
                  សាកល្បងទិញកាតាបតាម QR Code Demo ដើម្បីរក្សាទុកនៅទីនេះ។
                </p>
                <button
                  onClick={() => switchTab('shop')}
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#EC4899] hover:bg-pink-600 text-white text-xs font-semibold transition"
                >
                  ទៅទិញកាតាប
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {shelf.map((item) => (
                  <div
                    key={item.uid}
                    className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm space-y-2"
                  >
                    <div
                      className="h-28 rounded-xl p-2 flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}55` }}
                    >
                      <BagIllustration
                        category={item.category}
                        bg={item.color}
                        accent={item.accent}
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                        <Check className="w-3 h-3" />
                        មានក្នុងទូ
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 mt-1 line-clamp-1">
                        {item.nameKm}
                      </h4>
                      <p className="text-[10px] text-slate-500">រក្សាទុកថ្ងៃទី {item.ownedAt}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* ===================================== */}
      {/* MOBILE BOTTOM NAV (3 TABS, < md only) */}
      {/* ===================================== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around">
        <button
          onClick={() => switchTab('shop')}
          className={`flex flex-col items-center gap-0.5 px-5 py-1.5 rounded-xl transition ${
            activeTab === 'shop' ? 'text-[#EC4899] bg-[#FDF2F8]' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">ហាង / Shop</span>
        </button>
        <button
          onClick={() => switchTab('shelf')}
          className={`relative flex flex-col items-center gap-0.5 px-5 py-1.5 rounded-xl transition ${
            activeTab === 'shelf' ? 'text-[#EC4899] bg-[#FDF2F8]' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px] font-bold">ទូកាតាប</span>
          {shelf.length > 0 && (
            <span className="absolute top-0.5 right-3 min-w-[16px] h-[16px] px-1 rounded-full bg-slate-800 text-white text-[9px] font-bold flex items-center justify-center">
              {shelf.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 px-5 py-1.5 rounded-xl text-slate-500 transition"
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="text-[10px] font-bold">កន្ត្រក</span>
          {totalQty > 0 && (
            <span
              className={`absolute top-0.5 right-3 min-w-[16px] h-[16px] px-1 rounded-full bg-[#EC4899] text-white text-[9px] font-bold flex items-center justify-center ${
                badgePop ? 'animate-pop' : ''
              }`}
            >
              {totalQty}
            </span>
          )}
        </button>
      </nav>

      {/* ===================================== */}
      {/* CART SLIDE-OVER DRAWER                */}
      {/* ===================================== */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] flex justify-end transition-opacity duration-200 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={(e) => e.target === e.currentTarget && setIsCartOpen(false)}
      >
        <div
          className={`w-full max-w-md bg-white h-full shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-[#EC4899]" />
                <span>កន្ត្រកទិញទំនិញ</span>
              </h3>
              <p className="text-[11px] text-slate-500">ពិនិត្យទំនិញមុនពេលទូទាត់</p>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2 py-12">
                <ShoppingBag className="w-10 h-10 text-slate-300" />
                <p className="text-xs font-medium">កន្ត្រករបស់អ្នកនៅទទេ</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 bg-slate-50/50"
                >
                  <div
                    className="w-14 h-14 rounded-xl p-1.5 shrink-0"
                    style={{ backgroundColor: `${item.color}66` }}
                  >
                    <BagIllustration
                      category={item.category}
                      bg={item.color}
                      accent={item.accent}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate">{item.nameKm}</p>
                    <p className="text-xs font-bold text-[#EC4899] mt-0.5">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => changeQty(item.id, -1)}
                      className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                    <button
                      onClick={() => changeQty(item.id, 1)}
                      className="w-6 h-6 rounded-full bg-[#FDF2F8] text-[#EC4899] flex items-center justify-center hover:bg-pink-100"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-1 text-slate-400 hover:text-rose-500 transition"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-100 bg-slate-50/70 space-y-3">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>សរុបជាដុល្លារ (USD)</span>
                  <span className="font-bold text-slate-800 text-sm">
                    ${totalUsd.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>សរុបប្រហាក់ប្រហែល (KHR)</span>
                  <span className="font-semibold text-[#EC4899]">
                    {totalKhr.toLocaleString()} ៛
                  </span>
                </div>
              </div>
              <button
                onClick={openQrCheckout}
                className="w-full py-3 rounded-2xl bg-[#EC4899] hover:bg-pink-600 text-white font-bold text-sm shadow-sm transition active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>ទូទាត់ប្រាក់ (Checkout QR)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===================================== */}
      {/* QR CODE DEMO PAYMENT MODAL            */}
      {/* ===================================== */}
      {isQrOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[3px] flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setIsQrOpen(false)}
        >
          <div className="w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-up">
            {/* KHQR Style Header */}
            <div className="bg-[#E1232E] px-5 py-3.5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-wider text-sm">KHQR</span>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">DEMO</span>
              </div>
              <button
                onClick={() => setIsQrOpen(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 text-center space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  KawaiiBag Shop (Demo)
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-0.5">
                  ${totalUsd.toFixed(2)}
                </p>
                <p className="text-xs text-slate-500">≈ {totalKhr.toLocaleString()} ៛</p>
              </div>

              {/* Crisp Generated Demo QR Code SVG */}
              <div className="mx-auto w-48 h-48 p-3 rounded-2xl border-2 border-dashed border-slate-200 bg-white flex items-center justify-center">
                <DemoQRCode />
              </div>

              <p className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center justify-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>DEMO QR CODE — មិនមែនសម្រាប់បង់ប្រាក់ពិតទេ</span>
              </p>

              <button
                onClick={confirmDemoPayment}
                className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition active:scale-95 flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4 text-emerald-400" />
                <span>បញ្ជាក់ការបង់ប្រាក់ (Confirm Demo Payment)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================== */}
      {/* PAYMENT SUCCESS MODAL                 */}
      {/* ===================================== */}
      {isSuccessOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[3px] flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-3xl p-6 text-center shadow-2xl space-y-3 animate-fade-up">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center animate-pop">
              <Check className="w-8 h-8" strokeWidth={3} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">ទូទាត់ជោគជ័យ!</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              អរគុណសម្រាប់ការទិញ! កាតាបរបស់អ្នកត្រូវបានរក្សាទុកក្នុង{' '}
              <strong className="text-slate-700">ទូកាតាប (My Shelf)</strong> រួចរាល់ហើយ។
            </p>
            <button
              onClick={goToShelfAfterSuccess}
              className="w-full py-2.5 rounded-2xl bg-[#EC4899] hover:bg-pink-600 text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ទៅមើលទូកាតាប</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}