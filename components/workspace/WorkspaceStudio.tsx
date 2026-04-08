'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Armchair,
  BadgeDollarSign,
  Dumbbell,
  Gamepad2,
  Keyboard,
  LampDesk,
  Layers3,
  LayoutGrid,
  LaptopMinimal,
  Monitor,
  Package2,
  Paintbrush2,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Speaker,
  Trash2,
  Wind,
} from 'lucide-react';
import {
  useWorkspaceStore,
  type WorkspaceItem,
} from '@/store/useWorkspaceStore';
import WorkspaceEditor from '@/components/workspace/WorkspaceEditor';

type ProductCategory =
  | 'monitor'
  | 'computer'
  | 'health'
  | 'accessories'
  | 'smart'
  | 'gaming'
  | 'chair'
  | 'desk'
  | 'light'
  | 'whiteboard'
  | 'decor'
  | 'audio';

type AvailabilityTone = 'green' | 'amber' | 'red';

type CatalogProduct = Omit<WorkspaceItem, 'id' | 'isDragging' | 'x' | 'y'> & {
  price: number;
  originalPrice?: number;
  description: string;
  icon: LucideIcon;
  badge?: string;
  availabilityText: string;
  availabilityTone: AvailabilityTone;
};

const PRODUCT_TABS: Array<{
  id: ProductCategory;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'monitor', label: 'Monitors', icon: Monitor },
  { id: 'computer', label: 'Computer', icon: LaptopMinimal },
  { id: 'health', label: 'Health & Fitness', icon: Dumbbell },
  { id: 'accessories', label: 'Office Accessories', icon: Keyboard },
  { id: 'smart', label: 'Smart Home', icon: Wind },
  { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'chair', label: 'Chairs', icon: Armchair },
  { id: 'desk', label: 'Desks', icon: LayoutGrid },
  { id: 'light', label: 'Lighting', icon: LampDesk },
  { id: 'whiteboard', label: 'Whiteboard', icon: LayoutGrid },
  { id: 'decor', label: 'Decor', icon: Package2 },
  { id: 'audio', label: 'Audio & Video', icon: Speaker },
];

const PRODUCT_CATALOG: CatalogProduct[] = [
  {
    productId: 'monitor-wave',
    name: 'AquaView Monitor',
    category: 'monitor',
    description: '27 inch IPS display untuk kerja visual, design deck, dan task harian.',
    price: 220000,
    originalPrice: 280000,
    availabilityText: 'Only 4 left',
    availabilityTone: 'amber',
    badge: '-20%',
    width: 182,
    height: 120,
    fill: '#93C5FD',
    stroke: '#0F766E',
    label: 'MONITOR',
    image: '/items/monitor-wave.svg',
    icon: Monitor,
  },
  {
    productId: 'monitor-arc',
    name: 'Spectrum Pro Display',
    category: 'monitor',
    description: 'Panel lebar dengan warna lebih punchy untuk presentation corner.',
    price: 260000,
    originalPrice: 290000,
    availabilityText: '7 available',
    availabilityTone: 'green',
    badge: '-10%',
    width: 194,
    height: 122,
    fill: '#C4B5FD',
    stroke: '#7C3AED',
    label: 'DISPLAY',
    image: '/items/monitor-arc.svg',
    icon: Monitor,
  },
  {
    productId: 'laptop-office',
    name: 'Office Windows Laptop',
    category: 'computer',
    description: 'Laptop kerja praktis untuk admin task, spreadsheet, dan hybrid setup.',
    price: 180000,
    originalPrice: 230000,
    availabilityText: '7 available',
    availabilityTone: 'green',
    badge: '-30%',
    width: 182,
    height: 108,
    fill: '#FDE68A',
    stroke: '#F59E0B',
    label: 'LAPTOP',
    image: '/items/laptop-office.svg',
    icon: LaptopMinimal,
  },
  {
    productId: 'desktop-studio',
    name: 'Studio Mini Desktop',
    category: 'computer',
    description: 'Desktop compact untuk editing ringan dan workstation meja tetap.',
    price: 240000,
    originalPrice: 300000,
    availabilityText: 'Only 3 left',
    availabilityTone: 'amber',
    badge: '-20%',
    width: 208,
    height: 122,
    fill: '#BFDBFE',
    stroke: '#2563EB',
    label: 'COMPUTER',
    image: '/items/desktop-studio.svg',
    icon: LaptopMinimal,
  },
  {
    productId: 'walking-pad',
    name: 'Foldable Walking Pad',
    category: 'health',
    description: 'Cardio corner compact untuk daily movement tanpa makan banyak ruang.',
    price: 320000,
    originalPrice: 380000,
    availabilityText: 'Only 2 left',
    availabilityTone: 'amber',
    badge: '-15%',
    width: 204,
    height: 76,
    fill: '#CBD5E1',
    stroke: '#334155',
    label: 'FITNESS',
    image: '/items/walking-pad.svg',
    icon: Dumbbell,
  },
  {
    productId: 'spinning-bike',
    name: 'Home Spinning Bike',
    category: 'health',
    description: 'Bike indoor untuk sudut studio yang ingin tetap aktif dan premium.',
    price: 410000,
    originalPrice: 500000,
    availabilityText: 'Only 1 left',
    availabilityTone: 'amber',
    badge: '-18%',
    width: 156,
    height: 138,
    fill: '#FCA5A5',
    stroke: '#BE123C',
    label: 'BIKE',
    image: '/items/spinning-bike.svg',
    icon: Dumbbell,
  },
  {
    productId: 'keyboard-mx',
    name: 'Logitech MX Keyboard',
    category: 'accessories',
    description: 'Keyboard wireless full-size buat setup rapi dan produktif.',
    price: 65000,
    originalPrice: 80000,
    availabilityText: 'Only 2 left',
    availabilityTone: 'amber',
    badge: '-20%',
    width: 184,
    height: 58,
    fill: '#9CA3AF',
    stroke: '#374151',
    label: 'INPUT',
    image: '/items/keyboard-mx.svg',
    icon: Keyboard,
  },
  {
    productId: 'keyboard-magic',
    name: 'Magic Keyboard',
    category: 'accessories',
    description: 'Profil tipis dan clean untuk meja kerja yang minimal dan terang.',
    price: 85000,
    availabilityText: 'Unavailable',
    availabilityTone: 'red',
    width: 176,
    height: 50,
    fill: '#E5E7EB',
    stroke: '#6B7280',
    label: 'KEYBOARD',
    image: '/items/keyboard-magic.svg',
    icon: Keyboard,
  },
  {
    productId: 'air-purifier',
    name: 'Smart Air Purifier',
    category: 'smart',
    description: 'Bikin ruang terasa bersih dan lebih nyaman untuk kerja panjang.',
    price: 95000,
    availabilityText: 'Only 2 left',
    availabilityTone: 'amber',
    width: 92,
    height: 156,
    fill: '#E2E8F0',
    stroke: '#64748B',
    label: 'AIR',
    image: '/items/air-purifier.svg',
    icon: Wind,
  },
  {
    productId: 'dehumidifier-smart',
    name: 'Smart Dehumidifier',
    category: 'smart',
    description: 'Cocok untuk ruangan lembap dengan footprint ramping dan bersih.',
    price: 110000,
    availabilityText: 'Only 4 left',
    availabilityTone: 'amber',
    width: 84,
    height: 164,
    fill: '#F8FAFC',
    stroke: '#94A3B8',
    label: 'HOME',
    image: '/items/dehumidifier-smart.svg',
    icon: Wind,
  },
  {
    productId: 'ps5-console',
    name: 'PlayStation 5',
    category: 'gaming',
    description: 'Console centerpiece untuk entertainment zone atau game corner.',
    price: 280000,
    originalPrice: 350000,
    availabilityText: 'Only 5 left',
    availabilityTone: 'amber',
    badge: '-20%',
    width: 114,
    height: 170,
    fill: '#E0E7FF',
    stroke: '#1D4ED8',
    label: 'GAMING',
    image: '/items/ps5-console.svg',
    icon: Gamepad2,
  },
  {
    productId: 'switch-oled',
    name: 'Nintendo Switch OLED',
    category: 'gaming',
    description: 'Portable gaming set yang tetap cocok masuk di rak atau meja samping.',
    price: 220000,
    originalPrice: 250000,
    availabilityText: 'Only 5 left',
    availabilityTone: 'amber',
    badge: '-10%',
    width: 168,
    height: 100,
    fill: '#FCA5A5',
    stroke: '#DC2626',
    label: 'SWITCH',
    image: '/items/switch-oled.svg',
    icon: Gamepad2,
  },
  {
    productId: 'chair-a',
    name: 'Arc Lounge Chair',
    category: 'chair',
    description: 'Seat santai untuk fokus lama tanpa bikin layout terasa berat.',
    price: 150000,
    originalPrice: 190000,
    availabilityText: 'Unavailable',
    availabilityTone: 'red',
    badge: '-20%',
    width: 128,
    height: 128,
    fill: '#f4d35e',
    stroke: '#8a5a00',
    label: 'SEAT',
    image: '/items/chair-a.svg',
    icon: Armchair,
  },
  {
    productId: 'chair-b',
    name: 'Pebble Task Chair',
    category: 'chair',
    description: 'Siluet lebih ringan, cocok untuk setup compact dan modern.',
    price: 180000,
    availabilityText: 'Only 3 left',
    availabilityTone: 'amber',
    width: 118,
    height: 118,
    fill: '#ffcad4',
    stroke: '#a63f62',
    label: 'SEAT',
    image: '/items/chair-b.svg',
    icon: Armchair,
  },
  {
    productId: 'desk-bali',
    name: 'Electric Adjustable Desk',
    category: 'desk',
    description: 'Electric height adjustment untuk setup kerja duduk-berdiri yang lebih fleksibel.',
    price: 250000,
    originalPrice: 300000,
    availabilityText: '9+ available',
    availabilityTone: 'green',
    badge: '-30%',
    width: 230,
    height: 112,
    fill: '#d1d5db',
    stroke: '#1f2937',
    label: 'DESK',
    image: '/items/desk-electric.svg',
    icon: LayoutGrid,
  },
  {
    productId: 'desk-manual',
    name: 'Mechanical Adjustable Desk',
    category: 'desk',
    description: 'Versi manual yang tetap clean dan cocok untuk workspace modular.',
    price: 210000,
    availabilityText: 'Unavailable',
    availabilityTone: 'red',
    width: 224,
    height: 108,
    fill: '#e5e7eb',
    stroke: '#475569',
    label: 'DESK',
    image: '/items/desk-mechanical.svg',
    icon: LayoutGrid,
  },
  {
    productId: 'lamp-aurora',
    name: 'Smart LED Desk Lamp',
    category: 'light',
    description: 'Lampu meja ramping yang tampil premium dan pas untuk setup modern.',
    price: 95000,
    originalPrice: 120000,
    availabilityText: 'Only 2 left',
    availabilityTone: 'amber',
    badge: '-20%',
    width: 92,
    height: 146,
    fill: '#d1fae5',
    stroke: '#111827',
    label: 'LIGHT',
    image: '/items/lamp-smart-led.svg',
    icon: LampDesk,
  },
  {
    productId: 'whiteboard-magnetic',
    name: 'Magnetic Whiteboard',
    category: 'whiteboard',
    description: 'Flip chart magnetic whiteboard dengan bonus markers dan accessories.',
    price: 145000,
    originalPrice: 180000,
    availabilityText: '8 available',
    availabilityTone: 'green',
    badge: '-20%',
    width: 126,
    height: 170,
    fill: '#f8fafc',
    stroke: '#111827',
    label: 'BOARD',
    image: '/items/whiteboard-magnetic.svg',
    icon: LayoutGrid,
  },
  {
    productId: 'whiteboard-standing',
    name: 'Standing Whiteboard',
    category: 'whiteboard',
    description: 'Whiteboard besar untuk workshop, sprint room, atau planning zone.',
    price: 190000,
    availabilityText: '8 available',
    availabilityTone: 'green',
    width: 208,
    height: 126,
    fill: '#ffffff',
    stroke: '#111827',
    label: 'BOARD',
    image: '/items/whiteboard-standing.svg',
    icon: LayoutGrid,
  },
  {
    productId: 'decor-shelf',
    name: 'Mood Shelf',
    category: 'decor',
    description: 'Elemen dekor tipis untuk menambah karakter tanpa ramai.',
    price: 80000,
    availabilityText: 'Only 3 left',
    availabilityTone: 'amber',
    width: 148,
    height: 70,
    fill: '#ffd6a5',
    stroke: '#a85b00',
    label: 'DECOR',
    image: '/items/decor-shelf.svg',
    icon: Package2,
  },
  {
    productId: 'plant-corner',
    name: 'Corner Plant',
    category: 'decor',
    description: 'Aksen hijau yang bikin ruang terasa lebih segar dan ramah.',
    price: 60000,
    availabilityText: 'Only 4 left',
    availabilityTone: 'amber',
    width: 90,
    height: 120,
    fill: '#bde082',
    stroke: '#4f772d',
    label: 'GREEN',
    image: '/items/plant-corner.svg',
    icon: Package2,
  },
  {
    productId: 'speaker-marshall',
    name: 'Marshall Woburn Speaker',
    category: 'audio',
    description: 'Speaker statement piece untuk lounge desk atau creative room.',
    price: 170000,
    originalPrice: 210000,
    availabilityText: 'Only 1 left',
    availabilityTone: 'amber',
    badge: '-20%',
    width: 160,
    height: 110,
    fill: '#D6D3D1',
    stroke: '#92400E',
    label: 'AUDIO',
    image: '/items/speaker-marshall.svg',
    icon: Speaker,
  },
  {
    productId: 'speaker-homepod',
    name: 'Apple HomePod',
    category: 'audio',
    description: 'Speaker pintar compact dengan bentuk sederhana dan clean.',
    price: 120000,
    availabilityText: 'Only 3 left',
    availabilityTone: 'amber',
    width: 92,
    height: 136,
    fill: '#27272A',
    stroke: '#0F172A',
    label: 'SPEAKER',
    image: '/items/speaker-homepod.svg',
    icon: Speaker,
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);

const availabilityClasses: Record<AvailabilityTone, string> = {
  green: 'text-emerald-600 before:bg-emerald-500',
  amber: 'text-amber-600 before:bg-amber-500',
  red: 'text-rose-500 before:bg-rose-400',
};

export default function WorkspaceStudio() {
  const [activeTab, setActiveTab] = useState<ProductCategory>('monitor');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const placedItems = useWorkspaceStore((state) => state.placedItems);
  const selectedItemId = useWorkspaceStore((state) => state.selectedItemId);
  const addItem = useWorkspaceStore((state) => state.addItem);
  const clearItems = useWorkspaceStore((state) => state.clearItems);
  const removeItem = useWorkspaceStore((state) => state.removeItem);
  const selectItem = useWorkspaceStore((state) => state.selectItem);

  const filteredCatalog = useMemo(
    () => PRODUCT_CATALOG.filter((product) => product.category === activeTab),
    [activeTab]
  );

  const selectedItem =
    placedItems.find((item) => item.id === selectedItemId) ?? null;
  const totalPrice = placedItems.reduce((sum, item) => {
    const product = PRODUCT_CATALOG.find(
      (catalogItem) => catalogItem.productId === item.productId
    );
    return sum + (product?.price ?? 0);
  }, 0);
  const totalOriginalPrice = placedItems.reduce((sum, item) => {
    const product = PRODUCT_CATALOG.find(
      (catalogItem) => catalogItem.productId === item.productId
    );
    return sum + (product?.originalPrice ?? product?.price ?? 0);
  }, 0);
  const totalDiscount = Math.max(0, totalOriginalPrice - totalPrice);
  const cartItems = placedItems.map((item) => {
    const product = PRODUCT_CATALOG.find(
      (catalogItem) => catalogItem.productId === item.productId
    );

    return {
      id: item.id,
      name: item.name,
      label: item.label,
      image: item.image,
      price: product?.price ?? 0,
      originalPrice: product?.originalPrice ?? product?.price ?? 0,
    };
  });

  const handleAddItem = (product: CatalogProduct) => {
    const index = placedItems.length;

    addItem({
      productId: product.productId,
      name: product.name,
      category: product.category,
      image: product.image,
      width: product.width,
      height: product.height,
      fill: product.fill,
      stroke: product.stroke,
      label: product.label,
      x: 72 + (index % 3) * 36,
      y: 72 + (index % 4) * 28,
    });
  };

  const handleDropFromCatalog = ({
    productId,
    x,
    y,
  }: {
    productId: string;
    x: number;
    y: number;
  }) => {
    const product = PRODUCT_CATALOG.find((item) => item.productId === productId);
    if (!product) {
      return;
    }

    addItem({
      productId: product.productId,
      name: product.name,
      category: product.category,
      image: product.image,
      width: product.width,
      height: product.height,
      fill: product.fill,
      stroke: product.stroke,
      label: product.label,
      x,
      y,
    });
  };

  const summaryToneLabel = selectedItem?.label ?? 'None';
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(0,230,118,0.15),_transparent_28%),linear-gradient(180deg,_#fffdf8_0%,_#f3f6fb_45%,_#eef3f8_100%)] text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-[32px] border border-white/60 bg-white/70 px-5 py-4 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-slate-950 text-monis-accent shadow-lg shadow-slate-900/20">
              <Package2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Monis Studio
              </p>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Build a workspace that feels calm, bright, and yours.
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex">
            <div className="rounded-[24px] border border-slate-200/80 bg-slate-50/90 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Items
              </p>
              <p className="mt-1 text-lg font-semibold">{placedItems.length}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200/80 bg-slate-50/90 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Budget
              </p>
              <p className="mt-1 text-lg font-semibold">{formatPrice(totalPrice)}</p>
            </div>
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center justify-center gap-2 rounded-[24px] border border-slate-200/80 bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
            >
              <ShoppingCart className="h-4 w-4" />
              Cart
            </button>
          </div>
        </header>

        <section className="mb-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[32px] border border-white/70 bg-white/75 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-monis-accent/25 bg-monis-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700">
              <Paintbrush2 className="h-4 w-4 text-monis-accent" />
              Workspace Composer
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Susun furnitur, perangkat, lalu bentuk studio kerja yang terasa rapi, hidup, dan layak dipamerkan.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Atur sendiri meja kerja impianmu dengan drag & drop editor yang mudah digunakan, katalog produk yang lengkap, dan visual yang lebih kaya untuk membantu kamu membayangkan ruang kerja idealmu.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[28px] border border-slate-200/70 bg-slate-950 px-5 py-5 text-white shadow-[0_22px_60px_rgba(15,23,42,0.22)]">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                Experience
              </p>
              <p className="mt-3 text-xl font-semibold leading-snug">
                Drag & drop editor dengan katalog yang sekarang terasa seperti showroom.
              </p>
            </div>
            <div className="rounded-[28px] border border-slate-200/70 bg-white/80 px-5 py-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Catalog
              </p>
              <p className="mt-3 text-xl font-semibold leading-snug text-slate-900">
                Kursi, desk, lighting, decor, monitor, computer, fitness, accessories, smart home, gaming, dan audio semua tetap ada.
              </p>
            </div>
            <div className="rounded-[28px] border border-slate-200/70 bg-[linear-gradient(135deg,rgba(0,230,118,0.16),rgba(255,255,255,0.95))] px-5 py-5 shadow-[0_18px_50px_rgba(0,230,118,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-600">
                Visuals
              </p>
              <p className="mt-3 text-xl font-semibold leading-snug text-slate-950">
                Jadikan meja kerjamu terasa lebih hidup dengan visual yang lebih kaya, detail, dan warna yang lebih punchy.
              </p>
            </div>
          </div>
        </section>

        <section className="grid items-start gap-6 xl:grid-cols-[360px_minmax(0,1fr)_300px]">
          <aside className="self-start rounded-[32px] border border-white/70 bg-white/80 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between px-2 pt-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Catalog
                </p>
                <h3 className="mt-1 text-xl font-semibold">Pick your mood</h3>
              </div>
              <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                {filteredCatalog.length} items
              </div>
            </div>

            <div className="mb-5 -mx-1 overflow-x-auto px-1 pb-2">
              <div className="flex min-w-max gap-2">
                {PRODUCT_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 rounded-full px-4 py-3 text-left transition ${
                        isActive
                          ? 'bg-slate-950 text-white shadow-lg shadow-slate-900/20'
                          : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/80'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium whitespace-nowrap">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {filteredCatalog.map((product) => (
                <button
                  key={product.productId}
                  type="button"
                  onClick={() => handleAddItem(product)}
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = 'copy';
                    event.dataTransfer.setData(
                      'application/x-workspace-product',
                      JSON.stringify({
                        productId: product.productId,
                        width: product.width,
                        height: product.height,
                      })
                    );
                  }}
                  className="group w-full rounded-[30px] border border-slate-200/80 bg-white p-4 text-left shadow-[0_12px_35px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-monis-accent/50 hover:shadow-[0_18px_45px_rgba(15,23,42,0.1)]"
                >
                  <div className="relative mb-4 overflow-hidden rounded-[24px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-4 pb-4 pt-3">
                    {product.badge ? (
                      <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-3 py-1 text-xs font-bold text-white">
                        {product.badge}
                      </span>
                    ) : null}
                    <div className="flex h-40 items-center justify-center">
                      <Image
                        src={product.image ?? '/window.svg'}
                        alt={product.name}
                        width={220}
                        height={160}
                        className="max-h-36 w-auto object-contain drop-shadow-[0_16px_24px_rgba(15,23,42,0.16)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-xl font-semibold leading-tight text-slate-900">
                        {product.name}
                      </h4>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                        {product.label}
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-500">{product.description}</p>
                    <p className={`flex items-center gap-2 text-sm font-medium before:h-2.5 before:w-2.5 before:rounded-full ${availabilityClasses[product.availabilityTone]}`}>
                      {product.availabilityText}
                    </p>
                    <div className="flex items-end justify-between gap-3 pt-1">
                      <div>
                        {product.originalPrice ? (
                          <p className="text-sm text-slate-400 line-through">
                            {formatPrice(product.originalPrice)}
                          </p>
                        ) : null}
                        <p className="text-2xl font-semibold text-slate-950">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
                        <Plus className="h-4 w-4" />
                        Drag or add
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          <div className="flex flex-col self-start rounded-[36px] border border-white/70 bg-white/80 p-4 shadow-[0_28px_90px_rgba(15,23,42,0.1)] backdrop-blur-xl">
            <div className="mb-4 flex flex-col gap-3 rounded-[28px] border border-slate-200/70 bg-slate-50/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
                  Editor
                </p>
                <h3 className="mt-1 text-xl font-semibold text-slate-950">
                  Geser item langsung di studio canvas
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-slate-500 shadow-sm">
                  <Layers3 className="h-4 w-4 text-monis-accent" />
                  Klik item untuk memilih
                </div>
                <button
                  type="button"
                  onClick={clearItems}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                >
                  <Trash2 className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </div>

            <div className="h-[360px] sm:h-[420px] lg:h-[480px] xl:h-[520px] shrink-0">
              <WorkspaceEditor onCatalogDrop={handleDropFromCatalog} />
            </div>
          </div>

          <aside className="self-start xl:sticky xl:top-4">
            <div className="flex max-h-[540px] flex-col rounded-[32px] border border-white/70 bg-white/80 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Setup Summary
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-slate-950">
                  Komposisi kamu
                </h3>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-3">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                    Pieces
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">
                    {placedItems.length}
                  </p>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                    Total
                  </p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {formatPrice(totalPrice)}
                  </p>
                </div>
              </div>

              <div className="mb-5 rounded-[28px] border border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-4">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  <BadgeDollarSign className="h-3.5 w-3.5" />
                  Selected Item
                </p>
                {selectedItem ? (
                  <div className="space-y-2">
                    <p className="text-lg font-semibold text-slate-950">
                      {selectedItem.name}
                    </p>
                    <p className="text-sm leading-6 text-slate-600">
                      Posisi saat ini: X {Math.round(selectedItem.x)} / Y {Math.round(selectedItem.y)}
                    </p>
                    <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {summaryToneLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(selectedItem.id)}
                      className="mt-2 inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove item
                    </button>
                    <button
                      type="button"
                      onClick={openCart}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Checkout
                    </button>
                  </div>
                ) : (
                  <p className="text-sm leading-6 text-slate-500">
                    Belum ada item yang dipilih. Klik salah satu objek di canvas untuk melihat detail dan menghapusnya.
                  </p>
                )}
              </div>

              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
                {placedItems.length === 0 ? (
                  <div className="rounded-[28px] border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-sm leading-6 text-slate-500">
                    Mulai dari panel kiri. Tiap klik akan menambahkan elemen baru ke canvas.
                  </div>
                ) : (
                  placedItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectItem(item.id)}
                      className={`w-full rounded-[24px] border px-4 py-4 text-left transition ${
                        item.id === selectedItemId
                          ? 'border-monis-accent/50 bg-monis-accent/10'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-950">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500">
                            {item.label}
                          </p>
                        </div>
                        <div
                          className="h-4 w-4 rounded-full border"
                          style={{
                            backgroundColor: item.fill,
                            borderColor: item.stroke,
                          }}
                        />
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </aside>
        </section>
      </div>

      {isCartOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 py-8 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[32px] border border-white/70 bg-white p-6 shadow-[0_30px_100px_rgba(15,23,42,0.22)] sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Cart Summary
                </p>
                <h3 className="mt-2 text-3xl font-semibold text-slate-950">
                  Item yang dipilih
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-950"
              >
                Close
              </button>
            </div>

            <div className="mb-5 max-h-[360px] space-y-3 overflow-y-auto pr-1">
              {cartItems.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-slate-200 bg-slate-50 px-5 py-6 text-sm leading-6 text-slate-500">
                  Belum ada item di cart. Drag produk ke canvas atau tekan tombol add dulu.
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-[24px] border border-slate-200 bg-slate-50/70 px-4 py-4"
                  >
                    <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-[18px] bg-white">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={72}
                          height={72}
                          className="h-16 w-16 object-contain"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-semibold text-slate-950">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500">
                        {item.label}
                      </p>
                    </div>
                    <div className="text-right">
                      {item.originalPrice > item.price ? (
                        <p className="text-sm text-slate-400 line-through">
                          {formatPrice(item.originalPrice)}
                        </p>
                      ) : null}
                      <p className="text-lg font-semibold text-slate-950">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-5">
              <div className="flex items-center justify-between gap-4 py-2 text-sm text-slate-600">
                <span>Total harga seharusnya</span>
                <span className="font-semibold text-slate-950">
                  {formatPrice(totalOriginalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-2 text-sm text-slate-600">
                <span>Total diskon</span>
                <span className="font-semibold text-emerald-600">
                  -{formatPrice(totalDiscount)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <span className="text-base font-semibold text-slate-950">
                  Total harga bayar
                </span>
                <span className="text-2xl font-semibold text-slate-950">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  window.alert('Tinggal lanjut hubungkan ke third party payment gateway');
                }}
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Bayar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
