import React, { useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';
import { DepartmentId, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, department?: DepartmentId) => void;
  cartTotal: number;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedDepartment: DepartmentId;
  onDepartmentSelect: (dept: DepartmentId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenWhatsAppModal: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop-catalog', label: 'Shop' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'hostel-delivery', label: 'Delivery' },
  { id: 'about-us', label: 'About Us' },
  { id: 'store-locator', label: 'Store Locator' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  cartTotal,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentSelect,
  isDark,
  onToggleTheme,
  onOpenWhatsAppModal,
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [showStaffCard, setShowStaffCard] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPage !== 'shop-catalog') {
      onNavigate('shop-catalog', selectedDepartment);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5]/95 dark:bg-[#121412]/95 backdrop-blur-xl border-b border-[#E5E0D5] dark:border-[#292a28] shadow-sm transition-colors">
      {/* Slim Top Announcement Strip */}
      <div className="bg-[#28734f] dark:bg-[#015a38] text-white px-4 py-1.5 text-center text-[11px] font-semibold tracking-wider flex items-center justify-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap">
        <span className="flex items-center gap-1 shrink-0">
          <span className="material-symbols-outlined text-sm text-[#F2C66D]">location_on</span>
          Store Open in Sylhet (8:00 AM - 12:00 Midnight)
        </span>
        <span className="opacity-40" aria-hidden="true">|</span>
        <span className="flex items-center gap-1 shrink-0">
          <span className="material-symbols-outlined text-sm text-[#F2C66D]">bolt</span>
          20-30 Min Delivery to SUST, Modina Market &amp; Akhalia Hostels
        </span>
        <span className="opacity-40 hidden sm:inline" aria-hidden="true">|</span>
        <span className="hidden sm:flex items-center gap-1 shrink-0">
          <span className="material-symbols-outlined text-sm text-[#F2C66D]">chat</span>
          WhatsApp Quick Order: +880 1700-000000
        </span>
      </div>

      {/* Main Header Row + Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-2.5 flex flex-col justify-center gap-2">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Mark & Hub Pill */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#015a38] rounded-lg"
            >
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="KACHHE Brand Logo"
                className="h-8 w-8 rounded-lg object-contain"
                fallbackIcon="storefront"
              />
              <div className="flex flex-col">
                <span className="font-display text-[19px] text-[#015a38] dark:text-[#f2c66d] leading-none tracking-tight font-bold whitespace-nowrap">
                  KACHHE
                </span>
                <span className="text-[11px] text-[#576156] dark:text-[#d1c5b2] font-semibold mt-0.5 whitespace-nowrap">
                  কাছে · Sylhet Kiosk
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('store-locator')}
              className="hidden xl:flex items-center gap-1.5 bg-[#F1F5EF] dark:bg-[#1a1c1a] border border-[#E5E0D5] dark:border-[#292a28] px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#3f4942] dark:text-[#d1c5b2] hover:border-[#015a38] transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-sm text-[#28734f] dark:text-[#8cd6ab]">
                storefront
              </span>
              <span>Sylhet Station Rd / Varsity Gate</span>
            </button>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-xl hidden md:flex items-center bg-[#F1F5EF] dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] px-3 py-1 rounded-full shadow-inner focus-within:border-[#015a38] dark:focus-within:border-[#f2c66d] transition-colors"
          >
            <span className="material-symbols-outlined text-[#6f7a72] dark:text-[#d1c5b2] text-base ml-1 mr-2">
              search
            </span>
            <select
              aria-label="Filter category"
              value={selectedDepartment}
              onChange={(e) => {
                const dept = e.target.value as DepartmentId;
                onDepartmentSelect(dept);
                if (currentPage !== 'shop-catalog') {
                  onNavigate('shop-catalog', dept);
                }
              }}
              className="bg-[#FAF8F5] dark:bg-[#292a28] text-[#181d19] dark:text-[#e2e3df] text-[11px] font-semibold rounded-full px-2.5 py-1 outline-none cursor-pointer border border-[#E5E0D5] dark:border-[#4e4637]"
            >
              <option value="all">All Categories</option>
              <option value="snacks-drinks">Snacks &amp; Drinks</option>
              <option value="instant-meals">Instant Meals</option>
              <option value="groceries">Groceries</option>
              <option value="personal-care">Personal Care</option>
              <option value="household">Household</option>
              <option value="stationery">Stationery</option>
              <option value="accessories">Accessories</option>
            </select>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentPage !== 'shop-catalog' && e.target.value.trim().length > 0) {
                  onNavigate('shop-catalog', selectedDepartment);
                }
              }}
              placeholder="Search noodles, milk, chips, battery..."
              className="bg-transparent flex-1 px-3 py-1 text-[#181d19] dark:text-[#e2e3df] placeholder:text-[#6f7a72] dark:placeholder:text-[#9a8f7e] text-[13px] outline-none min-w-0"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-[#576156] hover:text-[#181d19] dark:text-[#d1c5b2] px-1.5"
                aria-label="Clear search"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            ) : (
              <kbd className="text-[11px] font-semibold text-[#576156] dark:text-[#d1c5b2] bg-[#E0E3DE] dark:bg-[#292a28] px-2 py-0.5 rounded-md hidden lg:inline-block">
                ⌘K
              </kbd>
            )}
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenWhatsAppModal}
              className="hidden sm:flex items-center gap-1.5 bg-[#28734f] hover:bg-[#015a38] dark:bg-[#015a38] dark:hover:bg-[#28734f] text-white px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">chat</span>
              <span>WhatsApp Order</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#FAF8F5] dark:bg-[#f2c66d] border border-[#28734f] dark:border-[#f2c66d] hover:bg-[#F1F5EF] dark:hover:bg-[#ffe5b8] text-[#015a38] dark:text-[#402d00] px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base text-[#28734f] dark:text-[#402d00]">
                shopping_bag
              </span>
              <span className="font-display text-[17px] font-bold tabular-nums leading-none">
                ৳ {cartTotal}
              </span>
              <span className="text-[11px] opacity-85 font-bold tabular-nums">
                ({cartCount} {cartCount === 1 ? 'item' : 'items'})
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'Switch to Warm Cream Tone' : 'Switch to Dark Obsidian Tone'}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] border border-[#E5E0D5] dark:border-[#4e4637] flex items-center justify-center text-[#015a38] dark:text-[#f2c66d] hover:bg-[#E0E3DE] dark:hover:bg-[#333533] transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <div className="relative pl-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowStaffCard((prev) => !prev)}
                className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#28734f]/30 dark:ring-[#f2c66d]/40 cursor-pointer block"
                title="Staff Assist & Kiosk Host"
              >
                <SafeImage
                  src={BRAND_ASSETS.staffAvatar}
                  alt="Staff Assist Profile"
                  className="w-full h-full object-cover"
                  fallbackIcon="support_agent"
                />
              </button>

              {showStaffCard && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#4e4637] rounded-2xl shadow-xl p-4 z-50 text-left">
                  <div className="flex items-center gap-3">
                    <SafeImage
                      src={BRAND_ASSETS.staffAvatar}
                      alt="Fahim - Store Associate"
                      className="w-10 h-10 rounded-full object-cover"
                      fallbackIcon="person"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#181d19] dark:text-[#e2e3df]">
                        Fahim · Floor Host
                      </p>
                      <p className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-semibold">
                        SUST Main Gate Kiosk #01
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-2.5 leading-relaxed">
                    Need help with self-checkout or finding a hostel item? Call or WhatsApp directly.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowStaffCard(false);
                        onOpenWhatsAppModal();
                      }}
                      className="flex-1 bg-[#015a38] text-white text-[11px] font-bold py-1.5 rounded-full cursor-pointer"
                    >
                      Quick Order
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowStaffCard(false)}
                      className="px-3 py-1.5 text-[11px] font-semibold text-[#576156] dark:text-[#d1c5b2] bg-[#F1F5EF] dark:bg-[#292a28] rounded-full cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 text-nowrap"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#28734f] text-white dark:bg-[#292a28] dark:text-[#f2c66d] shadow-sm'
                    : 'text-[#576156] dark:text-[#d1c5b2] hover:bg-[#F1F5EF] dark:hover:bg-[#292a28] hover:text-[#015a38] dark:hover:text-[#e2e3df]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
