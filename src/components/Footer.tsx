import React from 'react';
import { BRAND_ASSETS, DEPARTMENTS } from '../data/catalog';
import { DepartmentId, PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (page: PageRoute, department?: DepartmentId) => void;
  onOpenWhatsAppModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenWhatsAppModal }) => {
  return (
    <footer className="w-full bg-[#F5F2EB] dark:bg-[#0d0f0d] text-[#181d19] dark:text-[#e2e3df] border-t border-[#E5E0D5] dark:border-[#292a28] mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="KACHHE Brand Logo"
                className="h-8 w-8 rounded-lg object-contain"
                fallbackIcon="storefront"
              />
              <span className="font-display text-[22px] text-[#015a38] dark:text-[#f2c66d] font-bold tracking-tight">
                KACHHE (কাছে)
              </span>
            </div>
            <p className="font-display text-[18px] text-[#2C332D] dark:text-[#a7f3c6] font-bold">
              আপনার প্রয়োজন, একদম কাছে।
            </p>
            <p className="text-[14px] text-[#576156] dark:text-[#d1c5b2] max-w-sm leading-relaxed">
              Smart autonomous &amp; assisted convenience kiosks serving student dorms, residential
              apartments, and campuses across Sylhet with ultra-fast express delivery and extended
              midnight pickup.
            </p>
            <div className="flex flex-col gap-1.5 text-[13px] text-[#576156] dark:text-[#d1c5b2] mt-2">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#015a38] dark:text-[#8cd6ab]">
                  pin_drop
                </span>
                Station Road Hub &amp; SUST Gate Point, Sylhet
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#015a38] dark:text-[#8cd6ab]">
                  schedule
                </span>
                Open Daily: 8:00 AM – 12:00 Midnight
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#015a38] dark:text-[#8cd6ab]">
                  call
                </span>
                Helpline: +880 1700-000000
              </span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <button
                type="button"
                onClick={onOpenWhatsAppModal}
                aria-label="WhatsApp Chat Order"
                className="w-9 h-9 rounded-full bg-white dark:bg-[#1e201e] border border-[#DFD9CC] dark:border-[#4e4637] flex items-center justify-center text-[#576156] dark:text-[#d1c5b2] hover:bg-[#015a38] hover:text-white transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">chat</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('store-locator')}
                aria-label="Sylhet Kiosk Locations"
                className="w-9 h-9 rounded-full bg-white dark:bg-[#1e201e] border border-[#DFD9CC] dark:border-[#4e4637] flex items-center justify-center text-[#576156] dark:text-[#d1c5b2] hover:bg-[#015a38] hover:text-white transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">public</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                aria-label="Contact Support"
                className="w-9 h-9 rounded-full bg-white dark:bg-[#1e201e] border border-[#DFD9CC] dark:border-[#4e4637] flex items-center justify-center text-[#576156] dark:text-[#d1c5b2] hover:bg-[#015a38] hover:text-white transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">share</span>
              </button>
            </div>
          </div>

          {/* 7 Departments */}
          <div>
            <h3 className="font-display text-[17px] text-[#181d19] dark:text-[#e2e3df] font-bold mb-3">
              7 Departments
            </h3>
            <ul className="flex flex-col gap-2 text-[13px] text-[#576156] dark:text-[#d1c5b2]">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop-catalog', dept.id)}
                    className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                  >
                    {dept.catalogLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hostel Zones & Help */}
          <div>
            <h3 className="font-display text-[17px] text-[#181d19] dark:text-[#e2e3df] font-bold mb-3">
              Hostel Zones &amp; Help
            </h3>
            <ul className="flex flex-col gap-2 text-[13px] text-[#576156] dark:text-[#d1c5b2]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hostel-delivery')}
                  className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                >
                  SUST Campuses &amp; Halls
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hostel-delivery')}
                  className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                >
                  Modina Market Mess Hubs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hostel-delivery')}
                  className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                >
                  Akhalia &amp; Surma Hostels
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                >
                  Self-Checkout Smart Kiosks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWhatsAppModal}
                  className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                >
                  WhatsApp Instant Dispatch
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors text-left cursor-pointer"
                >
                  Report Kiosk Machine Issue
                </button>
              </li>
            </ul>
          </div>

          {/* Secure Payments */}
          <div>
            <h3 className="font-display text-[17px] text-[#181d19] dark:text-[#e2e3df] font-bold mb-3">
              Secure Payments
            </h3>
            <p className="text-[13px] text-[#576156] dark:text-[#d1c5b2] mb-3">
              Instant contactless and digital payment on delivery or kiosk tap:
            </p>
            <div className="flex flex-wrap gap-2">
              {['bKash', 'Nagad', 'Rocket', 'Cash on Delivery', 'Visa / POS Card'].map((pm) => (
                <span
                  key={pm}
                  className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#4e4637] px-3 py-1.5 rounded-lg text-[11px] text-[#181d19] dark:text-[#e2e3df] font-semibold"
                >
                  {pm}
                </span>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#4e4637]">
              <div className="flex items-center gap-2 text-[#015a38] dark:text-[#8cd6ab] text-[12px] font-bold">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                <span>100% Guaranteed Fresh</span>
              </div>
              <p className="text-[12px] text-[#576156] dark:text-[#d1c5b2] mt-1">
                All items packed safely from our certified Sylhet hub.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="border-t border-[#E5E0D5] dark:border-[#292a28] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#576156] dark:text-[#d1c5b2]">
          <p>© 2025 KACHHE Smart Micro-Retail Ltd. Sylhet, Bangladesh. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('about-us')}
              className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about-us')}
              className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="hover:text-[#015a38] dark:hover:text-[#f2c66d] transition-colors cursor-pointer"
            >
              Refund &amp; Replace
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
