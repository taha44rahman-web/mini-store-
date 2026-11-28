import React, { useMemo, useState } from 'react';
import { DEPARTMENTS, PRODUCTS } from '../data/catalog';
import { CartItem, DepartmentId, PageRoute, Product } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ShopCatalogPageProps {
  selectedDepartment: DepartmentId;
  onSelectDepartment: (dept: DepartmentId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onAddProduct: (product: Product, qty: number) => void;
  onInspectProduct: (product: Product) => void;
  onOpenAisleMap: () => void;
  onOpenWhatsAppModal: () => void;
  onOpenCart: () => void;
  onNavigate: (page: PageRoute) => void;
  cartItems: CartItem[];
}

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'fast-delivery';

const DIETARY_TAGS = [
  'Halal Certified',
  'Ready to Eat',
  'Vegetarian',
  'Midnight Pack',
  'Sylhet Origin Tea',
];

export const ShopCatalogPage: React.FC<ShopCatalogPageProps> = ({
  selectedDepartment,
  onSelectDepartment,
  searchQuery,
  onSearchChange,
  onAddProduct,
  onInspectProduct,
  onOpenAisleMap,
  onOpenWhatsAppModal,
  onOpenCart,
  onNavigate,
  cartItems,
}) => {
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(700);
  const [pricePreset, setPricePreset] = useState<string | null>(null);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(true);
  const [onlyOnSale, setOnlyOnSale] = useState<boolean>(false);
  const [onlyHotWater, setOnlyHotWater] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleLimit, setVisibleLimit] = useState<number>(12);
  const [cardQtys, setCardQtys] = useState<Record<string, number>>({});

  const getQty = (id: string) => cardQtys[id] ?? 1;
  const setQty = (id: string, delta: number) => {
    setCardQtys((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const applyPricePreset = (preset: string) => {
    if (pricePreset === preset) {
      setPricePreset(null);
      setMaxPrice(700);
      return;
    }
    setPricePreset(preset);
    if (preset === 'under-100') setMaxPrice(100);
    else if (preset === '100-300') setMaxPrice(300);
    else if (preset === '300-700') setMaxPrice(700);
    else setMaxPrice(1500);
  };

  const clearAllFilters = () => {
    onSelectDepartment('all');
    onSearchChange('');
    setActiveTags([]);
    setMaxPrice(1500);
    setPricePreset(null);
    setOnlyInStock(true);
    setOnlyOnSale(false);
    setOnlyHotWater(false);
  };

  const departmentCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS.length };
    for (const dept of DEPARTMENTS) {
      counts[dept.id] = PRODUCTS.filter((p) => p.department === dept.id).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedDepartment !== 'all' && product.department !== selectedDepartment) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          product.name.toLowerCase().includes(q) ||
          product.bnName.toLowerCase().includes(q) ||
          product.brand.toLowerCase().includes(q) ||
          product.categoryLabel.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (activeTags.length > 0) {
        const hasAllTags = activeTags.every((t) => product.tags.includes(t));
        if (!hasAllTags) return false;
      }
      if (pricePreset === '100-300') {
        if (product.price < 100 || product.price > 300) return false;
      } else if (pricePreset === '300-700') {
        if (product.price < 300 || product.price > 700) return false;
      } else if (pricePreset === '700-plus') {
        if (product.price < 700) return false;
      } else if (product.price > maxPrice) {
        return false;
      }
      if (onlyInStock && product.stock <= 0) return false;
      if (onlyOnSale && !product.mrp && !product.tags.includes('Student Discount')) {
        return false;
      }
      if (onlyHotWater && !product.hotWaterReady) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'fast-delivery') {
        return (b.fastDelivery ? 1 : 0) - (a.fastDelivery ? 1 : 0);
      }
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [
    selectedDepartment,
    searchQuery,
    activeTags,
    pricePreset,
    maxPrice,
    onlyInStock,
    onlyOnSale,
    onlyHotWater,
    sortBy,
  ]);

  const displayedProducts = filteredProducts.slice(0, visibleLimit);
  const activeDeptObj = DEPARTMENTS.find((d) => d.id === selectedDepartment);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cartSummaryNames = cartItems
    .slice(0, 3)
    .map((i) => i.name.split(' ')[0])
    .join(', ');

  return (
    <div className="flex flex-col w-full bg-[#FAF8F4] dark:bg-[#121412]">
      {/* Dynamic Catalog Sub-Nav / Quick Dispatch Strip */}
      <section className="w-full bg-[#F4F1EA] dark:bg-[#1a1c1a] border-b border-[#E6E2D8] dark:border-[#292a28] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-[#a7f3c6] border border-[#A8C7A5] dark:border-[#015a38] text-[11px] font-semibold">
              <span className="material-symbols-outlined text-xs">inventory</span>
              Sylhet Hub Live Shelf
            </span>
            <span className="text-[#3f4942] dark:text-[#d1c5b2] text-[13px] hidden sm:inline">
              Modina Market &amp; SUST Hostels:{' '}
              <strong className="text-[#015a38] dark:text-[#f2c66d] font-display text-[17px]">
                22 mins
              </strong>{' '}
              avg dispatch
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#015a38] dark:text-[#8cd6ab] text-sm">
              qr_code_scanner
            </span>
            <span className="text-[11px] text-[#5e5f5a] dark:text-[#d1c5b2]">
              Tap screen at store terminal to sync cart
            </span>
            <button
              type="button"
              onClick={onOpenAisleMap}
              className="ml-2 px-3 py-1 bg-white dark:bg-[#292a28] hover:bg-[#FAF8F5] dark:hover:bg-[#383a37] border border-[#E6E2D8] dark:border-[#4e4637] text-[#015a38] dark:text-[#f2c66d] text-[11px] font-semibold rounded-full transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-xs">local_convenience_store</span>
              Aisle Map View
            </button>
          </div>
        </div>
      </section>

      {/* Main Catalogue Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT SIDEBAR FILTERS */}
          <aside className="lg:col-span-3 flex flex-col gap-6">
            {/* Search Within Shelf */}
            <div className="bg-white dark:bg-[#1e201e] p-4 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm">
              <label
                htmlFor="catalogSearchInput"
                className="font-display text-[18px] text-[#181d19] dark:text-[#e2e3df] block mb-2 font-semibold"
              >
                Search Sylhet Kiosk
              </label>
              <div className="relative flex items-center">
                <input
                  id="catalogSearchInput"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Noodles, oil, chips, pens..."
                  className="w-full bg-[#FAF8F4] dark:bg-[#121412] border border-[#E6E2D8] dark:border-[#333533] text-[#181d19] dark:text-[#e2e3df] placeholder:text-[#6f7a72]/70 text-[13px] rounded-full pl-9 pr-4 py-2.5 outline-none focus:border-[#015a38]"
                />
                <span className="material-symbols-outlined text-[#6f7a72] absolute left-3 text-base">
                  search
                </span>
              </div>
            </div>

            {/* WhatsApp Handwritten List Express CTA Card */}
            <div className="bg-[#EAF2EB] dark:bg-[#1e201e] border border-[#A8C7A5] dark:border-[#015a38] p-5 rounded-xl text-[#181d19] dark:text-[#e2e3df] shadow-sm">
              <div className="flex items-start justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-[#015a38] text-white text-[11px] font-semibold">
                  Instant Dispatch
                </span>
                <span className="material-symbols-outlined text-[#015a38] dark:text-[#8cd6ab] text-2xl">
                  chat
                </span>
              </div>
              <h4 className="font-display text-[18px] mt-3 font-semibold">
                Too lazy to add one by one?
              </h4>
              <p className="text-[13px] text-[#3f4942] dark:text-[#d1c5b2] mt-1">
                Snap a photo of your handwritten grocery list or hostel paper note. We pack &amp;
                deliver in 30 mins!
              </p>
              <button
                type="button"
                onClick={onOpenWhatsAppModal}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#015a38] hover:bg-[#28734f] text-white px-4 py-2.5 rounded-full text-[12px] transition-all shadow-sm font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">photo_camera</span>
                <span>Send List on WhatsApp</span>
              </button>
            </div>

            {/* Categories Filter List */}
            <div className="bg-white dark:bg-[#1e201e] p-5 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#E6E2D8] dark:border-[#333533] pb-3">
                <span className="font-display text-[18px] font-semibold">Categories</span>
                <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold">
                  7 Departments
                </span>
              </div>
              <div className="flex flex-col gap-1.5 text-[13px]">
                <button
                  type="button"
                  onClick={() => onSelectDepartment('all')}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                    selectedDepartment === 'all'
                      ? 'bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-white font-bold border border-[#A8C7A5] dark:border-[#015a38]'
                      : 'text-[#3f4942] dark:text-[#d1c5b2] hover:bg-[#F4F1EA] dark:hover:bg-[#292a28]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-base">apps</span>
                    <span>All Shelf Items</span>
                  </span>
                  <span className="text-[11px] font-semibold tabular-nums">
                    {departmentCounts.all}
                  </span>
                </button>

                {DEPARTMENTS.map((dept) => {
                  const active = selectedDepartment === dept.id;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => onSelectDepartment(dept.id)}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-white font-bold border border-[#A8C7A5] dark:border-[#015a38]'
                          : 'text-[#3f4942] dark:text-[#d1c5b2] hover:bg-[#F4F1EA] dark:hover:bg-[#292a28]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="material-symbols-outlined text-base shrink-0">
                          {dept.catalogIcon}
                        </span>
                        <span className="truncate">{dept.catalogLabel}</span>
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums ml-2 shrink-0">
                        {departmentCounts[dept.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dietary & Tags */}
            <div className="bg-white dark:bg-[#1e201e] p-5 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex flex-col gap-3">
              <span className="font-display text-[18px] font-semibold">Dietary &amp; Tags</span>
              <div className="flex flex-wrap gap-2">
                {DIETARY_TAGS.map((tag) => {
                  const isActive = activeTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer flex items-center gap-1 ${
                        isActive
                          ? 'bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-white border-[#A8C7A5] dark:border-[#015a38]'
                          : 'bg-[#F4F1EA] dark:bg-[#292a28] text-[#3f4942] dark:text-[#d1c5b2] border-[#E6E2D8] dark:border-[#4e4637] hover:bg-[#E6E2D8]'
                      }`}
                    >
                      {tag === 'Halal Certified' && (
                        <span className="material-symbols-outlined text-xs">verified</span>
                      )}
                      <span>{tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range Slider & Presets */}
            <div className="bg-white dark:bg-[#1e201e] p-5 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-[18px] font-semibold">Price Range</span>
                <span className="font-display text-[16px] text-[#015a38] dark:text-[#f2c66d] font-bold tabular-nums">
                  ৳ 20 - ৳ {maxPrice}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={1500}
                step={10}
                value={maxPrice}
                onChange={(e) => {
                  setPricePreset(null);
                  setMaxPrice(Number(e.target.value));
                }}
                aria-label="Maximum price in BDT"
                className="w-full accent-[#015a38] cursor-pointer"
              />
              <div className="grid grid-cols-2 gap-2 mt-2">
                {[
                  { id: 'under-100', label: 'Under ৳ 100' },
                  { id: '100-300', label: '৳ 100 - ৳ 300' },
                  { id: '300-700', label: '৳ 300 - ৳ 700' },
                  { id: '700-plus', label: '৳ 700+' },
                ].map((preset) => {
                  const active = pricePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPricePreset(preset.id)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-colors text-center cursor-pointer border ${
                        active
                          ? 'bg-[#015a38] text-white border-[#015a38]'
                          : 'bg-[#F4F1EA] dark:bg-[#292a28] border-[#E6E2D8] dark:border-[#4e4637] text-[#3f4942] dark:text-[#d1c5b2] hover:bg-[#015a38] hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Store Inventory Toggles */}
            <div className="bg-white dark:bg-[#1e201e] p-5 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex flex-col gap-3">
              <span className="font-display text-[18px] font-semibold">Store Inventory</span>
              <label className="flex items-center justify-between cursor-pointer py-1">
                <span className="text-[13px]">In Stock at Sylhet Station Kiosk</span>
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="w-4 h-4 accent-[#015a38] cursor-pointer rounded"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer py-1">
                <span className="text-[13px]">Student Discount / On Sale</span>
                <input
                  type="checkbox"
                  checked={onlyOnSale}
                  onChange={(e) => setOnlyOnSale(e.target.checked)}
                  className="w-4 h-4 accent-[#015a38] cursor-pointer rounded"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer py-1">
                <span className="text-[13px]">Hot Water Ready (Instant)</span>
                <input
                  type="checkbox"
                  checked={onlyHotWater}
                  onChange={(e) => setOnlyHotWater(e.target.checked)}
                  className="w-4 h-4 accent-[#015a38] cursor-pointer rounded"
                />
              </label>
            </div>
          </aside>

          {/* RIGHT CATALOG CONTENT */}
          <section className="lg:col-span-9 flex flex-col gap-6">
            {/* Top Bar */}
            <div className="bg-white dark:bg-[#1e201e] p-5 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#5e5f5a] dark:text-[#d1c5b2] mb-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('home')}
                      className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors cursor-pointer"
                    >
                      Sylhet Kiosk
                    </button>
                    <span>/</span>
                    <span className="text-[#181d19] dark:text-[#e2e3df]">
                      Express Grocery &amp; Hostels
                    </span>
                  </div>
                  <h1 className="font-display text-[26px] sm:text-[30px] text-[#181d19] dark:text-[#e2e3df] tracking-tight font-semibold">
                    {activeDeptObj ? activeDeptObj.catalogLabel : 'All Kiosk Essentials'}{' '}
                    <span className="text-[#015a38] dark:text-[#f2c66d] text-[20px]">
                      / {activeDeptObj ? activeDeptObj.bnName : 'সব নিত্যপণ্য'}
                    </span>
                    <span className="text-[#5e5f5a] dark:text-[#d1c5b2] text-[12px] ml-2 font-normal tabular-nums">
                      ({filteredProducts.length} items matching)
                    </span>
                  </h1>
                </div>

                {/* Sort & View Controls */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center bg-[#F4F1EA] dark:bg-[#292a28] border border-[#E6E2D8] dark:border-[#4e4637] rounded-full px-3 py-1.5 shadow-inner">
                    <span className="material-symbols-outlined text-sm text-[#6f7a72] dark:text-[#d1c5b2] mr-1">
                      sort
                    </span>
                    <select
                      aria-label="Sort products"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="bg-transparent text-[#181d19] dark:text-[#e2e3df] text-[11px] font-semibold outline-none cursor-pointer"
                    >
                      <option value="popular">Most Popular in SUST</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="fast-delivery">Fastest Delivery (Under 15m)</option>
                    </select>
                  </div>

                  <div className="flex items-center bg-[#F4F1EA] dark:bg-[#292a28] border border-[#E6E2D8] dark:border-[#4e4637] rounded-full p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      title="Grid View"
                      aria-label="Grid View"
                      className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-[#015a38] text-white shadow-xs'
                          : 'text-[#5e5f5a] dark:text-[#d1c5b2]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm block">grid_view</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      title="List View"
                      aria-label="List View"
                      className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-[#015a38] text-white shadow-xs'
                          : 'text-[#5e5f5a] dark:text-[#d1c5b2]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm block">view_list</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E6E2D8] dark:border-[#333533]">
                <span className="text-[11px] text-[#5e5f5a] dark:text-[#d1c5b2] mr-1">
                  Filtered by:
                </span>
                {onlyInStock && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-white border border-[#A8C7A5] dark:border-[#015a38] text-[11px] font-semibold">
                    In Stock (Sylhet Store)
                    <button
                      type="button"
                      onClick={() => setOnlyInStock(false)}
                      className="material-symbols-outlined text-xs hover:text-[#ba1a1a] ml-0.5 cursor-pointer"
                      aria-label="Remove In Stock filter"
                    >
                      close
                    </button>
                  </span>
                )}
                {selectedDepartment !== 'all' && activeDeptObj && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F1EA] dark:bg-[#292a28] border border-[#E6E2D8] dark:border-[#4e4637] text-[11px] font-semibold">
                    {activeDeptObj.name}
                    <button
                      type="button"
                      onClick={() => onSelectDepartment('all')}
                      className="material-symbols-outlined text-xs hover:text-[#ba1a1a] ml-0.5 cursor-pointer"
                    >
                      close
                    </button>
                  </span>
                )}
                {activeTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F1EA] dark:bg-[#292a28] border border-[#E6E2D8] dark:border-[#4e4637] text-[11px] font-semibold"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className="material-symbols-outlined text-xs hover:text-[#ba1a1a] ml-0.5 cursor-pointer"
                    >
                      close
                    </button>
                  </span>
                ))}
                {maxPrice < 1500 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F1EA] dark:bg-[#292a28] border border-[#E6E2D8] dark:border-[#4e4637] text-[11px] font-semibold tabular-nums">
                    Under ৳ {maxPrice}
                    <button
                      type="button"
                      onClick={() => {
                        setPricePreset(null);
                        setMaxPrice(1500);
                      }}
                      className="material-symbols-outlined text-xs hover:text-[#ba1a1a] ml-0.5 cursor-pointer"
                    >
                      close
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[#015a38] dark:text-[#f2c66d] hover:underline text-[11px] font-bold ml-1 cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            </div>

            {/* Product Grid or Empty State */}
            {displayedProducts.length === 0 ? (
              <div className="bg-white dark:bg-[#1e201e] border border-[#E6E2D8] dark:border-[#292a28] rounded-2xl p-12 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-[#015a38] dark:text-[#f2c66d]">
                  search_off
                </span>
                <h3 className="font-display text-xl font-bold">No matching items on shelf</h3>
                <p className="text-sm text-[#576156] dark:text-[#d1c5b2] max-w-md">
                  Try widening your price range, clearing dietary tags, or sending your custom item
                  via WhatsApp Dispatch.
                </p>
                <div className="flex gap-3 mt-2">
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-5 py-2 rounded-full bg-[#015a38] text-white text-xs font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                  <button
                    type="button"
                    onClick={onOpenWhatsAppModal}
                    className="px-5 py-2 rounded-full bg-[#EAF2EB] text-[#015a38] text-xs font-bold cursor-pointer"
                  >
                    Request via WhatsApp
                  </button>
                </div>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {displayedProducts.map((product) => {
                  const qty = getQty(product.id);
                  return (
                    <div
                      key={product.id}
                      className="bg-white dark:bg-[#1e201e] hover:shadow-md p-3.5 rounded-xl border border-[#E6E2D8] dark:border-[#333533] flex flex-col justify-between transition-all duration-200 shadow-sm group"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="relative w-full h-44 rounded-lg overflow-hidden bg-[#FAF8F4] dark:bg-[#121412] mb-3 block cursor-pointer"
                        >
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            fallbackLabel={product.name}
                          />
                          {product.badge && (
                            <span
                              className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[11px] font-bold shadow-xs ${
                                product.badgeVariant === 'amber'
                                  ? 'bg-[#F2C66D] text-[#1E231E]'
                                  : product.badgeVariant === 'alert'
                                    ? 'bg-[#ffdad6] text-[#93000a]'
                                    : product.badgeVariant === 'neutral'
                                      ? 'bg-[#F0EBE1] text-[#015a38] border border-[#E6E2D8]'
                                      : 'bg-[#EAF2EB] text-[#015a38] border border-[#A8C7A5]'
                              }`}
                            >
                              {product.badge}
                            </span>
                          )}
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-white/95 dark:bg-[#1e201e]/95 text-[#015a38] dark:text-[#8cd6ab] border border-[#E6E2D8] dark:border-[#4e4637] text-[11px] font-semibold flex items-center gap-1 shadow-xs">
                            <span className="material-symbols-outlined text-xs">shelves</span>
                            {product.shelf}
                          </span>
                        </button>

                        <div className="flex items-center justify-between text-[#5e5f5a] dark:text-[#d1c5b2] text-[11px] mb-1">
                          <span className="truncate">{product.brand}</span>
                          <span
                            className={`font-bold shrink-0 tabular-nums ${
                              product.stock <= 9
                                ? 'text-[#ba1a1a] dark:text-[#ffb4ab]'
                                : 'text-[#015a38] dark:text-[#8cd6ab]'
                            }`}
                          >
                            {product.stock <= 5 ? 'Low stock' : `${product.stock} in stock`}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left font-display text-[18px] text-[#181d19] dark:text-[#e2e3df] leading-tight font-semibold group-hover:text-[#015a38] dark:group-hover:text-[#f2c66d] cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <p className="text-[12px] text-[#5e5f5a] dark:text-[#d1c5b2] mt-0.5">
                          {product.bnName}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 flex flex-col gap-2.5 border-t border-[#F0EBE1] dark:border-[#333533]">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-[24px] text-[#015a38] dark:text-[#f2c66d] font-bold tabular-nums">
                            ৳ {product.price}
                          </span>
                          {product.mrp && (
                            <span className="text-[12px] text-[#5e5f5a] dark:text-[#9a8f7e] line-through opacity-70 tabular-nums">
                              MRP ৳ {product.mrp}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center bg-[#FAF8F4] dark:bg-[#121412] border border-[#E6E2D8] dark:border-[#333533] rounded-full px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() => setQty(product.id, -1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#E6E2D8] dark:hover:bg-[#292a28] font-bold cursor-pointer"
                              aria-label={`Decrease quantity for ${product.name}`}
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-[12px] font-semibold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(product.id, 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-[#E6E2D8] dark:hover:bg-[#292a28] font-bold cursor-pointer"
                              aria-label={`Increase quantity for ${product.name}`}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddProduct(product, qty)}
                            className="flex-1 bg-[#28734f] hover:bg-[#015a38] dark:bg-[#f2c66d] dark:hover:bg-[#ffe5b8] text-white dark:text-[#402d00] text-[12px] py-2.5 px-3 rounded-full flex items-center justify-center gap-1.5 transition-colors shadow-sm font-semibold cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">
                              add_shopping_cart
                            </span>
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* List View */
              <div className="flex flex-col gap-3">
                {displayedProducts.map((product) => {
                  const qty = getQty(product.id);
                  return (
                    <div
                      key={product.id}
                      className="bg-white dark:bg-[#1e201e] border border-[#E6E2D8] dark:border-[#333533] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="w-20 h-20 rounded-xl bg-[#FAF8F4] dark:bg-[#121412] overflow-hidden shrink-0 cursor-pointer"
                        >
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            fallbackLabel={product.name}
                          />
                        </button>
                        <div className="min-w-0">
                          <div className="text-[11px] text-[#5e5f5a] dark:text-[#d1c5b2]">
                            {product.brand} · {product.shelf} · {product.stock} in stock
                          </div>
                          <button
                            type="button"
                            onClick={() => onInspectProduct(product)}
                            className="font-display text-lg font-bold hover:text-[#015a38] dark:hover:text-[#f2c66d] text-left cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <p className="text-xs text-[#5e5f5a] dark:text-[#d1c5b2]">
                            {product.bnName} · {product.unit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                        <div className="text-right">
                          <span className="font-display text-2xl font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                            ৳ {product.price}
                          </span>
                          {product.mrp && (
                            <div className="text-[11px] line-through text-[#5e5f5a] tabular-nums">
                              MRP ৳ {product.mrp}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center bg-[#FAF8F4] dark:bg-[#121412] border border-[#E6E2D8] dark:border-[#333533] rounded-full px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => setQty(product.id, -1)}
                            className="w-7 h-7 rounded-full font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(product.id, 1)}
                            className="w-7 h-7 rounded-full font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddProduct(product, qty)}
                          className="bg-[#28734f] hover:bg-[#015a38] text-white text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">
                            add_shopping_cart
                          </span>
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination & Load More Module */}
            {filteredProducts.length > 0 && (
              <div className="bg-white dark:bg-[#1e201e] p-5 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                <div className="flex items-center gap-3">
                  <div className="w-36 bg-[#F0EBE1] dark:bg-[#292a28] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#015a38] dark:bg-[#f2c66d] h-full transition-all"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round((displayedProducts.length / filteredProducts.length) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="text-[12px] text-[#5e5f5a] dark:text-[#d1c5b2] tabular-nums">
                    Showing {displayedProducts.length} of {filteredProducts.length} products
                  </span>
                </div>

                {displayedProducts.length < filteredProducts.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((v) => v + 12)}
                    className="px-5 py-2.5 rounded-full bg-[#FAF8F4] dark:bg-[#292a28] hover:bg-[#F0EBE1] border border-[#E6E2D8] dark:border-[#4e4637] text-[12px] font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">expand_more</span>
                    <span>Load More Products</span>
                  </button>
                )}
              </div>
            )}

            {/* In-Store Terminal & Self-Service Walkthrough Bento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="bg-white dark:bg-[#1e201e] p-4 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex items-start gap-3">
                <span className="material-symbols-outlined text-[#015a38] dark:text-[#8cd6ab] text-2xl p-2 bg-[#EAF2EB] dark:bg-[#015a38]/40 rounded-lg">
                  qr_code_2
                </span>
                <div>
                  <h4 className="font-display text-[17px] font-semibold">Kiosk Self Checkout</h4>
                  <p className="text-[13px] text-[#5e5f5a] dark:text-[#d1c5b2]">
                    Pick items directly from shelf &amp; scan barcode on terminal screen.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1e201e] p-4 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex items-start gap-3">
                <span className="material-symbols-outlined text-[#015a38] dark:text-[#8cd6ab] text-2xl p-2 bg-[#EAF2EB] dark:bg-[#015a38]/40 rounded-lg">
                  contactless
                </span>
                <div>
                  <h4 className="font-display text-[17px] font-semibold">
                    Tap &amp; Pay bKash / Card
                  </h4>
                  <p className="text-[13px] text-[#5e5f5a] dark:text-[#d1c5b2]">
                    Fast QR scan payment without cash queue or delayed change.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1e201e] p-4 rounded-xl border border-[#E6E2D8] dark:border-[#292a28] shadow-sm flex items-start gap-3">
                <span className="material-symbols-outlined text-[#015a38] dark:text-[#8cd6ab] text-2xl p-2 bg-[#EAF2EB] dark:bg-[#015a38]/40 rounded-lg">
                  electric_moped
                </span>
                <div>
                  <h4 className="font-display text-[17px] font-semibold">Free SUST Hall Drop</h4>
                  <p className="text-[13px] text-[#5e5f5a] dark:text-[#d1c5b2]">
                    Delivered directly to Hall-1, Hall-2, Hall-3 or Modina Mess Gate.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Sticky Quick Cart Bar */}
      {cartCount > 0 && (
        <div className="sticky bottom-4 z-30 max-w-4xl mx-auto px-4 w-full mt-4">
          <div className="bg-white/95 dark:bg-[#1e201e]/95 backdrop-blur-md p-3 rounded-full border border-[#E6E2D8] dark:border-[#4e4637] shadow-xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 pl-2 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#015a38] flex items-center justify-center text-white font-display text-[18px] font-bold shadow-xs shrink-0 tabular-nums">
                {cartCount}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-[#5e5f5a] dark:text-[#d1c5b2] uppercase tracking-wider font-semibold">
                  Active Shopping Bag
                </span>
                <span className="font-display text-[17px] font-bold truncate tabular-nums">
                  ৳ {cartTotal}{' '}
                  <span className="font-body text-[12px] text-[#015a38] dark:text-[#8cd6ab] font-normal">
                    · {cartCount} {cartCount === 1 ? 'item' : 'items'} ({cartSummaryNames})
                  </span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenWhatsAppModal}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[#EAF2EB] dark:bg-[#292a28] hover:bg-[#d8e8da] text-[#015a38] dark:text-[#8cd6ab] border border-[#A8C7A5] dark:border-[#4e4637] rounded-full text-[12px] transition-colors font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">chat</span>
                <span>WhatsApp Checkout</span>
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="px-5 py-2.5 bg-[#015a38] hover:bg-[#28734f] text-white text-[12px] rounded-full flex items-center gap-2 shadow-md transition-all font-semibold cursor-pointer"
              >
                <span>Review Bag &amp; Pay</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
