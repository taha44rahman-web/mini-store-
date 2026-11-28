import React from 'react';
import { BRAND_ASSETS, BUNDLES, DEPARTMENTS, PRODUCTS } from '../data/catalog';
import { Bundle, DepartmentId, PageRoute, Product } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, department?: DepartmentId) => void;
  onAddProduct: (product: Product, qty?: number) => void;
  onAddBundle: (bundle: Bundle) => void;
  onInspectProduct: (product: Product) => void;
  onOpenWhatsAppModal: () => void;
  onOpenKioskDemo: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onAddProduct,
  onAddBundle,
  onInspectProduct,
  onOpenWhatsAppModal,
  onOpenKioskDemo,
}) => {
  const expressProducts = PRODUCTS.filter((p) => p.isExpress);
  const popularProducts = PRODUCTS.filter((p) => p.isPopular);

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION WITH WARM AMBIENCE & OVERLAY STATS */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-[#F5F1E9] dark:from-[#0d0f0d] dark:to-[#121412]">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#28734f]/8 dark:bg-[#f2c66d]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-40 w-[30rem] h-[30rem] bg-[#F2C66D]/20 dark:bg-[#015a38]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Hero Copy & Micro Triggers */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Tag & Operational Metadata */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#28734f] dark:bg-[#015a38] text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  <span className="material-symbols-outlined text-sm text-[#a7f3c6]">
                    sensors
                  </span>
                  Live in Sylhet · Akhalia Gate
                </span>
                <span className="inline-flex items-center gap-1 bg-[#F1F5EF] dark:bg-[#292a28] border border-[#DFD9CC] dark:border-[#4e4637] text-[#3f4942] dark:text-[#d1c5b2] px-3 py-1.5 rounded-full text-[11px] font-semibold">
                  <span className="material-symbols-outlined text-sm text-[#015a38] dark:text-[#f2c66d]">
                    flash_on
                  </span>
                  20-30 Min Hostel Run
                </span>
              </div>

              {/* Bilingual Hero Headline */}
              <div className="flex flex-col gap-2">
                <h1 className="font-display text-[36px] sm:text-[44px] lg:text-[48px] text-[#015a38] dark:text-[#ffe5b8] tracking-tight font-extrabold leading-[1.12] [text-wrap:balance]">
                  আপনার প্রয়োজন, <br className="hidden sm:inline" />
                  একদম কাছে।
                </h1>
                <p className="font-display text-[20px] sm:text-[23px] text-[#2C332D] dark:text-[#a7f3c6] font-bold tracking-tight">
                  Everyday essentials, without the extra journey.
                </p>
              </div>

              {/* Description */}
              <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#576156] dark:text-[#d1c5b2] max-w-xl">
                Shop everyday hostel and apartment groceries with frictionless ease. Walk into our
                modern self-checkout micro-store near SUST campus or tap online for swift 20-30
                minute room delivery.
              </p>

              {/* Primary / Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('shop-catalog', 'all')}
                  className="flex items-center gap-3 bg-[#015a38] hover:bg-[#28734f] dark:bg-[#f2c66d] dark:hover:bg-[#ffe5b8] text-white dark:text-[#402d00] px-7 py-3.5 rounded-full text-[14px] font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>SHOP NOW</span>
                  <span className="bg-[#F2C66D] dark:bg-[#015a38] text-[#181d19] dark:text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                    180+ Items
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="flex items-center gap-2 bg-white dark:bg-[#292a28] border border-[#DFD9CC] dark:border-[#4e4637] hover:bg-[#F1F5EF] dark:hover:bg-[#383a37] text-[#181d19] dark:text-[#e2e3df] px-6 py-3.5 rounded-full text-[14px] font-semibold transition-all active:scale-95 shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xl text-[#015a38] dark:text-[#f2c66d]">
                    qr_code_scanner
                  </span>
                  <span>How It Works</span>
                </button>
              </div>

              {/* WhatsApp Quick Order Banner Card */}
              <div className="mt-2 bg-white dark:bg-[#1a1c1a] border border-[#E5E0D5] dark:border-[#292a28] p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#28734f] dark:bg-[#015a38] flex items-center justify-center text-white shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-2xl">chat</span>
                  </div>
                  <div>
                    <p className="text-[13px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                      Quick WhatsApp Dispatch
                    </p>
                    <p className="text-[12px] text-[#576156] dark:text-[#d1c5b2]">
                      Send a photo of your dorm shopping list or product names
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenWhatsAppModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F1F5EF] dark:bg-[#292a28] hover:bg-[#28734f] text-[#015a38] dark:text-[#f2c66d] hover:text-white border border-[#DFD9CC] dark:border-[#4e4637] px-4 py-2 rounded-full text-[12px] transition-all whitespace-nowrap font-bold cursor-pointer"
                >
                  <span>Chat &amp; Order</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Right Hero Visual Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative bg-white dark:bg-[#1e201e] rounded-3xl overflow-hidden shadow-lg border border-[#E5E0D5] dark:border-[#292a28]">
                <div className="relative h-80 sm:h-96 w-full">
                  <SafeImage
                    src={BRAND_ASSETS.heroKiosk}
                    alt="Modern KACHHE self-checkout convenience mini-mart interior in Sylhet"
                    className="w-full h-full object-cover"
                    fallbackIcon="storefront"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#1e201e] via-white/25 dark:via-[#1e201e]/30 to-transparent" />
                </div>

                {/* Overlaid Live Convenience Metrics */}
                <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 pointer-events-none">
                  <div className="bg-[#FAF8F5]/95 dark:bg-[#121412]/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-[#DFD9CC] dark:border-[#4e4637]">
                    <span className="material-symbols-outlined text-xs text-[#015a38] dark:text-[#f2c66d]">
                      bolt
                    </span>
                    <span className="text-[11px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                      20-30m Hostel Delivery
                    </span>
                  </div>
                  <div className="bg-[#FAF8F5]/95 dark:bg-[#121412]/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-[#DFD9CC] dark:border-[#4e4637]">
                    <span className="material-symbols-outlined text-xs text-[#28734f] dark:text-[#8cd6ab]">
                      touch_app
                    </span>
                    <span className="text-[11px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                      4-Step Self-Checkout
                    </span>
                  </div>
                </div>

                {/* Overlaid Bottom Hardware Status */}
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-[19px] text-[#015a38] dark:text-[#ffe5b8] font-bold">
                        SUST Main Gate Kiosk #01
                      </p>
                      <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2] flex items-center gap-1 mt-0.5">
                        <span className="material-symbols-outlined text-xs text-[#28734f] dark:text-[#8cd6ab]">
                          verified
                        </span>
                        Fully stocked &amp; ready for self-scan
                      </p>
                    </div>
                    <span className="bg-[#28734f] dark:bg-[#015a38] text-white dark:text-[#a7f3c6] font-display text-[17px] font-bold px-3.5 py-1 rounded-xl shadow-sm">
                      OPEN
                    </span>
                  </div>

                  {/* Live Stat Strip */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="bg-[#F1F5EF] dark:bg-[#1a1c1a] border border-[#E5E0D5] dark:border-[#333533] p-2.5 rounded-xl flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#015a38] dark:text-[#f2c66d]">
                        currency_lira
                      </span>
                      <div>
                        <div className="text-[10px] font-bold text-[#576156] dark:text-[#d1c5b2]">
                          PRICE INTEGRITY
                        </div>
                        <div className="text-[12px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                          100% MRP Guarantee
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#F1F5EF] dark:bg-[#1a1c1a] border border-[#E5E0D5] dark:border-[#333533] p-2.5 rounded-xl flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#28734f] dark:text-[#8cd6ab]">
                        pin_drop
                      </span>
                      <div>
                        <div className="text-[10px] font-bold text-[#576156] dark:text-[#d1c5b2]">
                          DELIVERY RADIUS
                        </div>
                        <div className="text-[12px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                          3 KM Campus Zone
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1-TAP HOSTEL EXPRESS SECTION */}
      <section
        className="py-10 bg-[#F5F2EB] dark:bg-[#1a1c1a] border-t border-b border-[#E5E0D5] dark:border-[#292a28]"
        id="quick-essentials-express"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#28734f]/10 dark:bg-[#015a38]/40 text-[#015a38] dark:text-[#8cd6ab] border border-[#28734f]/20 dark:border-[#015a38] px-3 py-1 rounded-full text-[11px] uppercase tracking-wider mb-2 font-bold">
                <span className="material-symbols-outlined text-sm">bolt</span>
                <span>1-TAP HOSTEL EXPRESS · জরুরি প্রয়োজন</span>
              </div>
              <h2 className="font-display text-[26px] sm:text-[30px] text-[#181d19] dark:text-[#e2e3df] tracking-tight font-bold">
                Need Something Urgently?{' '}
                <span className="text-[#015a38] dark:text-[#f2c66d]">(ঝটপট প্রয়োজনীয় পণ্য)</span>
              </h2>
              <p className="text-[15px] text-[#576156] dark:text-[#d1c5b2] max-w-2xl mt-1">
                Grab frequently purchased dorm &amp; student essentials in seconds. Fewer clicks,
                clearer prices, delivered to your gate or ready for self-scan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('hostel-delivery')}
              className="bg-white dark:bg-[#292a28] border border-[#DFD9CC] dark:border-[#4e4637] px-4 py-2 rounded-2xl flex items-center gap-2.5 shadow-sm self-start md:self-auto cursor-pointer hover:border-[#015a38]"
            >
              <span className="material-symbols-outlined text-lg text-[#015a38] dark:text-[#8cd6ab]">
                electric_moped
              </span>
              <div className="text-left">
                <p className="text-[11px] text-[#015a38] dark:text-[#f2c66d] font-bold leading-tight">
                  SUST Hall &amp; Akhalia Express
                </p>
                <p className="text-[12px] text-[#576156] dark:text-[#d1c5b2] leading-none mt-0.5">
                  15-20 Min Delivery
                </p>
              </div>
            </button>
          </div>

          {/* 3 Express Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {expressProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#1e201e] rounded-3xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md border border-[#E5E0D5] dark:border-[#292a28] transition-all duration-200 group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(item)}
                    className="relative w-full h-48 rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5]/60 dark:border-[#333533] flex items-center justify-center p-2 cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={item.name}
                    />
                    {item.badge && (
                      <span className="absolute top-2 left-2 bg-[#28734f] dark:bg-[#015a38] text-white text-[11px] px-2.5 py-0.5 rounded-full shadow-sm font-semibold">
                        {item.badge}
                      </span>
                    )}
                    <span className="absolute bottom-2 right-2 bg-white/95 dark:bg-[#292a28]/95 text-[#576156] dark:text-[#d1c5b2] text-[11px] px-2 py-0.5 rounded-md flex items-center gap-1 border border-[#DFD9CC] dark:border-[#4e4637]">
                      <span className="material-symbols-outlined text-xs text-[#015a38] dark:text-[#8cd6ab]">
                        shelves
                      </span>
                      {item.shelf}
                    </span>
                  </button>

                  <div className="flex flex-col gap-1 mt-3">
                    <div className="flex items-center justify-between text-[#576156] dark:text-[#d1c5b2] text-[11px]">
                      <span>{item.categoryLabel}</span>
                      <span className="text-[#015a38] dark:text-[#8cd6ab] font-bold">
                        In Stock (Sylhet)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(item)}
                      className="text-left font-display text-[19px] text-[#181d19] dark:text-[#e2e3df] group-hover:text-[#015a38] dark:group-hover:text-[#f2c66d] transition-colors font-bold cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2]">{item.bnName}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#E5E0D5] dark:border-[#333533]">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">
                      Instant Price
                    </span>
                    <span className="font-display text-[26px] text-[#015a38] dark:text-[#f2c66d] leading-none font-bold tabular-nums">
                      ৳ {item.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddProduct(item, 1)}
                    className="bg-[#28734f] hover:bg-[#015a38] dark:bg-[#f2c66d] dark:hover:bg-[#ffe5b8] text-white dark:text-[#402d00] px-4 py-2.5 rounded-full text-[12px] font-bold transition-all active:scale-95 flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">bolt</span>
                    <span>+ 1-Tap Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY DEPARTMENT (7 CATEGORIES) */}
      <section className="py-12 bg-[#FAF8F5] dark:bg-[#121412]" id="catalog-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold tracking-widest uppercase">
                Quick Aisle Navigation
              </span>
              <h2 className="font-display text-[30px] text-[#181d19] dark:text-[#e2e3df] mt-1 font-bold">
                Shop by Department
              </h2>
            </div>
            <p className="text-[15px] text-[#576156] dark:text-[#d1c5b2] max-w-md">
              Browse instant inventory organized into 7 distinct departments. Real-time updates
              every 15 minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => onNavigate('shop-catalog', dept.id)}
                className="group bg-white dark:bg-[#1e201e] hover:bg-[#F1F5EF] dark:hover:bg-[#292a28] border border-[#E5E0D5] dark:border-[#333533] p-4 rounded-2xl flex flex-col items-start justify-between min-h-[160px] transition-all transform hover:-translate-y-1 shadow-sm text-left cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F1F5EF] dark:bg-[#292a28] group-hover:bg-[#28734f] text-[#015a38] dark:text-[#f2c66d] group-hover:text-white flex items-center justify-center transition-colors border border-[#E5E0D5] dark:border-[#4e4637]">
                  <span className="material-symbols-outlined text-2xl">{dept.icon}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold inline-block mb-1">
                    {dept.countLabel}
                  </span>
                  <h3 className="font-display text-[17px] text-[#181d19] dark:text-[#e2e3df] group-hover:text-[#015a38] dark:group-hover:text-[#f2c66d] leading-tight transition-colors font-bold">
                    {dept.name}
                  </h3>
                  <p className="text-[12px] text-[#576156] dark:text-[#d1c5b2] mt-0.5">
                    {dept.bnName}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL STUDENT & HOSTEL SURVIVAL BUNDLES */}
      <section className="py-8 bg-[#F5F2EB] dark:bg-[#1a1c1a] border-t border-b border-[#E5E0D5] dark:border-[#292a28]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUNDLES.map((bundle, idx) => (
              <div
                key={bundle.id}
                className="relative bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] p-6 sm:p-8 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div
                  className={`absolute -right-8 -top-8 w-44 h-44 rounded-full blur-2xl pointer-events-none ${
                    idx === 0 ? 'bg-[#F2C66D]/20' : 'bg-[#28734f]/10'
                  }`}
                />
                <div className="flex items-start justify-between gap-4 relative z-10">
                  <span className="bg-[#015a38] text-white text-[11px] px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                    {bundle.badgeLeft}
                  </span>
                  <span
                    className={`text-[11px] px-3 py-1 rounded-full font-bold ${
                      idx === 0
                        ? 'bg-[#F2C66D] text-[#181d19]'
                        : 'bg-[#F1F5EF] dark:bg-[#292a28] text-[#015a38] dark:text-[#8cd6ab] border border-[#DFD9CC] dark:border-[#4e4637]'
                    }`}
                  >
                    {bundle.badgeRight}
                  </span>
                </div>

                <div className="my-6 relative z-10">
                  <h3 className="font-display text-[28px] text-[#015a38] dark:text-[#ffe5b8] font-bold tracking-tight">
                    {bundle.name}
                  </h3>
                  <p className="text-[15px] text-[#576156] dark:text-[#d1c5b2] mt-1">
                    {bundle.itemsSummary}
                  </p>
                  <div className="flex items-baseline gap-3 mt-4">
                    <span className="font-display text-[28px] text-[#015a38] dark:text-[#f2c66d] font-bold tabular-nums">
                      ৳ {bundle.price}
                    </span>
                    <span className="line-through text-[15px] text-[#576156]/70 dark:text-[#9a8f7e] tabular-nums">
                      ৳ {bundle.originalPrice}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddBundle(bundle)}
                  className="w-full bg-[#015a38] hover:bg-[#28734f] dark:bg-[#f2c66d] dark:hover:bg-[#ffe5b8] text-white dark:text-[#402d00] py-3 rounded-full text-[14px] font-bold transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-sm cursor-pointer relative z-10"
                >
                  <span className="material-symbols-outlined text-lg">{bundle.icon}</span>
                  <span>{bundle.buttonLabel}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR & DAILY ESSENTIALS (8 CORE ITEMS) */}
      <section className="py-12 lg:py-16 bg-[#FAF8F5] dark:bg-[#121412]" id="popular-items">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#015a38] dark:text-[#f2c66d] text-xl">
                  local_fire_department
                </span>
                <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold tracking-widest uppercase">
                  Campus Favourites
                </span>
              </div>
              <h2 className="font-display text-[30px] text-[#181d19] dark:text-[#e2e3df] mt-1 font-bold">
                Popular &amp; Daily Essentials
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[12px] text-[#576156] dark:text-[#d1c5b2] font-semibold">
                Sylhet Akhalia Stock Live
              </span>
              <button
                type="button"
                onClick={() => onNavigate('shop-catalog', 'all')}
                className="px-4 py-1.5 rounded-full bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] text-[12px] font-bold text-[#015a38] dark:text-[#f2c66d] hover:border-[#015a38] transition-colors cursor-pointer"
              >
                View Full Catalogue →
              </button>
            </div>
          </div>

          {/* 8 Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-[#1e201e] hover:bg-[#F5F3EC] dark:hover:bg-[#292a28] border border-[#E5E0D5] dark:border-[#333533] p-4 rounded-3xl flex flex-col justify-between transition-all duration-200 group shadow-sm hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="relative w-full h-48 rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5]/50 dark:border-[#333533] block cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={product.name}
                    />
                    <span className="absolute top-2 left-2 bg-[#28734f] dark:bg-[#015a38] text-white text-[11px] px-2.5 py-0.5 rounded-full shadow-sm font-semibold">
                      In Stock · Sylhet Store
                    </span>
                  </button>

                  <div className="flex flex-col gap-1.5 mt-4">
                    <span className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">
                      {product.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="text-left font-display text-[18px] text-[#181d19] dark:text-[#e2e3df] font-bold group-hover:text-[#015a38] dark:group-hover:text-[#f2c66d] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2]">
                      {product.bnName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-5 bg-[#F1F5EF] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl px-3 py-2">
                  <span className="font-display text-[24px] text-[#015a38] dark:text-[#f2c66d] font-bold tabular-nums">
                    ৳ {product.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddProduct(product, 1)}
                    className="h-10 px-4 rounded-full bg-[#015a38] hover:bg-[#28734f] dark:bg-[#f2c66d] dark:hover:bg-[#ffe5b8] text-white dark:text-[#402d00] text-[12px] font-bold transition-all active:scale-95 flex items-center gap-1 shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">add</span>
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW SELF-SERVICE SHOPPING WORKS (4-STEP WALKTHROUGH) */}
      <section
        className="py-16 bg-[#F5F2EB] dark:bg-[#1a1c1a] border-t border-b border-[#E5E0D5] dark:border-[#292a28]"
        id="how-it-works-kiosk"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold tracking-widest uppercase">
              Self-Checkout Micro-Store
            </span>
            <h2 className="font-display text-[30px] text-[#181d19] dark:text-[#e2e3df] mt-1 font-bold">
              How Self-Service Shopping Works
            </h2>
            <p className="text-[15px] text-[#576156] dark:text-[#d1c5b2] mt-2">
              Experience frictionless autonomous retail in Sylhet. No queues, no hassle, scan and
              go within 90 seconds.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={onOpenKioskDemo}
                className="px-5 py-2 rounded-full bg-[#015a38] hover:bg-[#28734f] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">barcode_scanner</span>
                <span>Try Interactive Kiosk Scanner</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="px-5 py-2 rounded-full bg-white dark:bg-[#292a28] border border-[#E5E0D5] dark:border-[#4e4637] text-xs font-bold text-[#181d19] dark:text-[#e2e3df] hover:border-[#015a38] cursor-pointer"
              >
                Full Step-by-Step Guide
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                icon: 'meeting_room',
                title: 'ENTER',
                bn: 'সহজ প্রবেশ',
                desc: 'Walk in freely at our Sylhet location near SUST campus. Open daily from 8:00 AM till midnight.',
                foot: 'No app installation required',
              },
              {
                num: '02',
                icon: 'shopping_basket',
                title: 'PICK',
                bn: 'পণ্য পছন্দ করুন',
                desc: 'Browse organized shelves, chilled drink racks, hot food counters, and grab your required items.',
                foot: 'Transparent printed BDT prices',
              },
              {
                num: '03',
                icon: 'barcode_scanner',
                title: 'SCAN',
                bn: 'বারকোড স্ক্যান',
                desc: 'Tap barcodes in front of the digital kiosk scanner. Your interactive live receipt updates immediately.',
                foot: 'Laser fast optical recognition',
              },
              {
                num: '04',
                icon: 'contactless',
                title: 'PAY & GO',
                bn: 'ট্যাপে পেমেন্ট',
                desc: 'Pay via bKash QR, Nagad, debit card, or cash deposit. Friendly kiosk assistants are on standby.',
                foot: 'SMS receipt & bag provided',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] p-6 rounded-3xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-2xl bg-[#F1F5EF] dark:bg-[#292a28] border border-[#DFD9CC] dark:border-[#4e4637] text-[#015a38] dark:text-[#f2c66d] font-display text-[22px] flex items-center justify-center font-bold tabular-nums">
                      {step.num}
                    </span>
                    <span className="material-symbols-outlined text-[#28734f] dark:text-[#8cd6ab] text-2xl">
                      {step.icon}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                    {step.title}
                  </h3>
                  <p className="text-[12px] text-[#015a38] dark:text-[#8cd6ab] font-semibold mt-0.5">
                    {step.bn}
                  </p>
                  <p className="text-[14px] text-[#576156] dark:text-[#d1c5b2] mt-3 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E0D5] dark:border-[#333533] flex items-center gap-2 text-[#576156] dark:text-[#d1c5b2] text-[12px]">
                  <span className="material-symbols-outlined text-sm text-[#015a38] dark:text-[#8cd6ab]">
                    check_circle
                  </span>
                  <span>{step.foot}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOSTEL DELIVERY ZONE CALLOUT */}
      <section className="py-12 bg-[#FAF8F5] dark:bg-[#121412]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <span className="inline-flex items-center gap-1.5 bg-[#28734f] dark:bg-[#015a38] text-white text-[11px] px-3.5 py-1.5 rounded-full w-max shadow-sm font-semibold">
                  <span className="material-symbols-outlined text-sm">delivery_dining</span>
                  Hostel Express Dispatch
                </span>
                <h2 className="font-display text-[28px] sm:text-[30px] text-[#181d19] dark:text-[#e2e3df] font-bold leading-tight">
                  Direct 20-30 Min Delivery to SUST Halls &amp; Akhalia Hostels
                </h2>
                <p className="text-[15px] text-[#576156] dark:text-[#d1c5b2]">
                  Studying late or tied to dorm assignments? We deliver chilled sodas, hot ramen,
                  toiletries, and printing paper directly to hostel main gates within 30 minutes
                  flat.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    'Shahbag Halls',
                    'Medda Student Messes',
                    'Akhalia Private Hostels',
                    'Modina Market Residential',
                  ].map((zone) => (
                    <span
                      key={zone}
                      className="bg-[#F1F5EF] dark:bg-[#292a28] border border-[#E5E0D5] dark:border-[#4e4637] text-[#181d19] dark:text-[#e2e3df] px-3 py-1.5 rounded-xl text-[12px] flex items-center gap-1 font-semibold"
                    >
                      <span className="material-symbols-outlined text-xs text-[#015a38] dark:text-[#8cd6ab]">
                        apartment
                      </span>
                      {zone}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    type="button"
                    onClick={onOpenWhatsAppModal}
                    className="flex items-center gap-2.5 bg-[#015a38] hover:bg-[#28734f] dark:bg-[#f2c66d] dark:hover:bg-[#ffe5b8] text-white dark:text-[#402d00] px-6 py-3 rounded-full text-[14px] font-bold transition-transform active:scale-95 shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-xl">send</span>
                    <span>Send WhatsApp Order List</span>
                  </button>
                  <span className="text-[13px] text-[#576156] dark:text-[#d1c5b2]">
                    Min order ৳ 150 · ৳ 20 Flat Campus Delivery
                  </span>
                </div>
              </div>

              {/* Right Zone Visual Metric Card */}
              <div className="lg:col-span-5 bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-6 rounded-2xl flex flex-col gap-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#015a38] dark:text-[#f2c66d] font-bold">
                    SYLHET EXPRESS DISPATCH
                  </span>
                  <span className="text-[11px] font-bold text-[#28734f] dark:text-[#8cd6ab]">
                    Active Riders: 12
                  </span>
                </div>

                <div className="relative bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] p-4 rounded-xl flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#015a38] text-white flex items-center justify-center font-bold text-sm tabular-nums">
                      1
                    </span>
                    <div>
                      <div className="text-[12px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                        KACHHE Akhalia Hub Store
                      </div>
                      <div className="text-[12px] text-[#576156] dark:text-[#d1c5b2]">
                        Instant Picking (3-5 min)
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 pl-4 border-l border-dashed border-[#28734f] py-1">
                    <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold bg-[#E8F3ED] dark:bg-[#015a38]/40 px-2 py-0.5 rounded-md">
                      Bicycle &amp; EV Courier Route
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#28734f] text-white flex items-center justify-center font-bold text-sm tabular-nums">
                      2
                    </span>
                    <div>
                      <div className="text-[12px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                        Your Hostel Main Gate / Reception
                      </div>
                      <div className="text-[12px] text-[#576156] dark:text-[#d1c5b2]">
                        Handover &amp; bKash Scan (15-20 min)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[#576156] dark:text-[#d1c5b2] text-[13px] pt-2">
                  <span>Avg. Delivery Velocity:</span>
                  <span className="font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                    21.4 Minutes Today
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORE LOCATION & OPERATING TIMINGS */}
      <section className="py-12 bg-[#F5F2EB] dark:bg-[#1a1c1a] border-t border-[#E5E0D5] dark:border-[#292a28]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-sm">
              <div className="flex flex-col gap-4">
                <span className="text-[11px] text-[#015a38] dark:text-[#8cd6ab] font-bold tracking-widest uppercase">
                  Physical Mini-Store
                </span>
                <h2 className="font-display text-[30px] text-[#181d19] dark:text-[#e2e3df] font-bold">
                  Visit Our Store in Sylhet
                </h2>
                <p className="text-[15px] text-[#576156] dark:text-[#d1c5b2]">
                  Drop by for self-checkout browsing, chilled beverages, or instant parcel
                  collection.
                </p>

                <div className="flex flex-col gap-3 mt-2">
                  <div className="flex items-start gap-3 bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3 rounded-2xl">
                    <span className="material-symbols-outlined text-[#015a38] dark:text-[#f2c66d] text-xl mt-0.5">
                      location_on
                    </span>
                    <div>
                      <div className="text-[12px] font-bold">Address &amp; Gate</div>
                      <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2]">
                        KACHHE Smart Retail, Akhalia Varsity Road (Opposite SUST 2nd Gate), Sylhet
                        3114
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3 rounded-2xl">
                    <span className="material-symbols-outlined text-[#28734f] dark:text-[#8cd6ab] text-xl mt-0.5">
                      schedule
                    </span>
                    <div>
                      <div className="text-[12px] font-bold">Operating Hours</div>
                      <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2]">
                        Open 8:00 AM – 12:00 Midnight · 7 Days a Week
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3 rounded-2xl">
                    <span className="material-symbols-outlined text-[#015a38] dark:text-[#f2c66d] text-xl mt-0.5">
                      call
                    </span>
                    <div>
                      <div className="text-[12px] font-bold">Direct Assistance</div>
                      <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2]">
                        +880 1700-000000 / sylhet@kachhe.store
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('store-locator')}
                  className="flex-1 bg-[#F1F5EF] dark:bg-[#292a28] hover:bg-[#E0E3DE] dark:hover:bg-[#383a37] border border-[#DFD9CC] dark:border-[#4e4637] text-[#181d19] dark:text-[#e2e3df] font-bold py-3 rounded-full text-[13px] text-center transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base text-[#015a38] dark:text-[#f2c66d]">
                    directions
                  </span>
                  <span>View All 3 Sylhet Hubs</span>
                </button>
              </div>
            </div>

            {/* Map Visual Plate */}
            <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl overflow-hidden min-h-[360px] shadow-sm relative">
              <SafeImage
                src={BRAND_ASSETS.sylhetMapPlate}
                alt="Akhalia SUST Gate Sylhet Map View"
                className="w-full h-full min-h-[380px] object-cover"
                fallbackIcon="map"
              />
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto bg-white/95 dark:bg-[#1e201e]/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-[#E5E0D5] dark:border-[#4e4637] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#015a38] text-white flex items-center justify-center font-bold shrink-0">
                  <span className="material-symbols-outlined text-xl">store</span>
                </div>
                <div>
                  <div className="text-[13px] font-bold">KACHHE Sylhet Flagship Kiosk</div>
                  <div className="text-[12px] text-[#576156] dark:text-[#d1c5b2]">
                    30 seconds walk from SUST Varsity gate
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
