import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HowItWorksPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsAppModal: () => void;
  onOpenKioskDemo: () => void;
}

const FAQS = [
  {
    id: 'cash',
    icon: 'payments',
    question: 'Can I pay with cash at the self-checkout terminal?',
    answer:
      'Yes, absolutely! Our autonomous kiosk terminals are equipped with automated Bangladeshi Taka (BDT) note validators. You can deposit ৳10, ৳20, ৳50, ৳100, ৳500, and ৳1000 notes directly. The machine calculates and dispenses exact change automatically, or you can opt to round up change to your bKash wallet.',
  },
  {
    id: 'barcode',
    icon: 'qr_code_scanner',
    question: "What if a product barcode won't scan or the label is torn?",
    answer:
      'Never worry! Each checkout kiosk has an on-screen visual keypad where you can tap the product category or enter the 3-digit short code printed in bold under each shelf. Additionally, our friendly floor host will assist you in under 5 seconds to clear your item.',
  },
  {
    id: 'min-order',
    icon: 'local_shipping',
    question: 'Is there a minimum order and what are delivery charges for dorms?',
    answer:
      'To keep delivery reliable and ultra-fast, the minimum order value is only ৳ 150. Delivery across SUST campus, university halls, Modina Market student messes, and Akhalia has a flat subsidized rate of just ৳ 20 (Free on orders ৳ 500+).',
  },
  {
    id: 'hours',
    icon: 'schedule',
    question: 'What are the exact store opening and delivery operating hours?',
    answer:
      'Both our physical Sylhet kiosks and delivery fleet operate non-stop 7 days a week from 8:00 AM until 12:00 Midnight. Late-night study session noodles, stationery emergencies, and morning breakfast supplies are always covered.',
  },
  {
    id: 'replacement',
    icon: 'sync_problem',
    question: 'What if I receive an incorrect or damaged item via hostel delivery?',
    answer:
      'We provide a No-Questions-Asked Instant Replacement guarantee. Just take a quick photo and message us on WhatsApp within 2 hours. Our rider will swap it immediately or refund to your bKash wallet.',
  },
];

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  onNavigate,
  onOpenWhatsAppModal,
  onOpenKioskDemo,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>('cash');

  return (
    <div className="relative w-full overflow-hidden px-4 sm:px-8 lg:px-12 py-10 lg:py-16 bg-[#FAF8F5] dark:bg-[#121412]">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-[#A8C7A5]/25 dark:bg-[#f2c66d]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-96 -right-24 w-96 h-96 bg-[#F2C66D]/15 dark:bg-[#015a38]/20 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col gap-12 sm:gap-20 relative">
        {/* Page Title & Mode Switcher */}
        <div className="flex flex-col items-center text-center gap-4 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] text-[#28734f] dark:text-[#f2c66d] text-xs font-semibold shadow-sm">
            <span className="material-symbols-outlined text-base">alt_route</span>
            <span>DUAL CONVENIENCE SYSTEM · দুটি সহজ উপায়</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl text-[#1E231E] dark:text-[#e2e3df] max-w-3xl tracking-tight font-semibold">
            How <span className="text-[#28734f] dark:text-[#f2c66d]">KACHHE</span> Works
            <span className="block font-display text-2xl sm:text-3xl text-[#28734f] dark:text-[#a7f3c6] font-normal mt-2">
              কীভাবে কাছে কাজ করে
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#4F594E] dark:text-[#d1c5b2] max-w-2xl leading-relaxed">
            Whether stepping into our hyper-modern Sylhet smart kiosk in person or tapping from your
            hostel dorm room bed, express retail is under your control.
          </p>

          {/* Fast Scroll Switchers */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 p-1.5 bg-[#F5F2EB] dark:bg-[#1a1c1a] border border-[#E4DFD3] dark:border-[#333533] rounded-full shadow-sm">
            <a
              href="#instore-guide"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#28734f] hover:bg-[#015a38] text-white text-sm font-semibold transition-transform active:translate-y-0.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-lg">storefront</span>
              <span>1. Self-Service In-Store Guide</span>
            </a>
            <a
              href="#hostel-delivery-guide"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white dark:bg-[#292a28] hover:bg-[#FAF8F5] text-[#1E231E] dark:text-[#e2e3df] border border-[#E4DFD3] dark:border-[#4e4637] text-sm font-semibold transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-lg text-[#28734f] dark:text-[#8cd6ab]">
                moped
              </span>
              <span>2. Instant Hostel Delivery Flow</span>
            </a>
          </div>
        </div>

        {/* SECTION 1: IN-STORE SELF-SERVICE SHOPPING */}
        <section className="flex flex-col gap-8 scroll-mt-36" id="instore-guide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4DFD3] dark:border-[#292a28] pb-5">
            <div>
              <span className="text-xs font-semibold text-[#28734f] dark:text-[#8cd6ab] tracking-widest uppercase">
                PHYSICAL STORE EXPERIENCE
              </span>
              <h2 className="font-display text-3xl text-[#1E231E] dark:text-[#e2e3df] mt-1 font-semibold">
                The Modern Self-Service Store
              </h2>
              <p className="font-display text-lg text-[#28734f] dark:text-[#f2c66d]">
                ইন-স্টোর সেলফ-সার্ভিস শপিং
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenKioskDemo}
                className="flex items-center gap-2 bg-[#015a38] hover:bg-[#28734f] text-white px-4 py-2 rounded-full text-xs font-bold shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">barcode_scanner</span>
                <span>Launch Kiosk Simulator</span>
              </button>
              <div className="flex items-center gap-2 text-[#4F594E] dark:text-[#d1c5b2] text-xs bg-white dark:bg-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] px-4 py-2 rounded-full shadow-sm">
                <span className="material-symbols-outlined text-sm text-[#28734f] dark:text-[#8cd6ab]">
                  storefront
                </span>
                <span>Sylhet Station Rd &amp; SUST Gate Kiosks Active</span>
              </div>
            </div>
          </div>

          {/* 4 Steps Modular Bento Flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              {
                num: '01',
                icon: 'sensor_door',
                title: 'ENTER & EXPLORE',
                bn: 'দোকানে প্রবেশ করুন',
                desc: 'Walk straight into our climate-controlled Sylhet mini-store. Grab a sanitized, lightweight basket at the gate. Clean, bright aisles mapped by bilingual indicators.',
                footIcon: 'ac_unit',
                foot: 'Always Air-Conditioned',
              },
              {
                num: '02',
                icon: 'front_hand',
                title: 'PICK FREELY',
                bn: 'পণ্য নির্বাচন করুন',
                desc: 'Touch and inspect fresh items without being watched or pressured. Transparent BDT (৳) prices and verifiable fresh dates on every single shelf and pack.',
                footIcon: 'price_check',
                foot: '100% Fixed Transparent MRP',
              },
              {
                num: '03',
                icon: 'barcode_scanner',
                title: 'SELF-SCAN KIOSK',
                bn: 'বারকোড স্ক্যান করুন',
                desc: 'Place items on our checkout stand. Pass the barcode over the fast laser beam. Our oversized Bangla/English touch screen updates your subtotal in real time.',
                footIcon: 'speed',
                foot: 'Instant Laser Registration',
              },
              {
                num: '04',
                icon: 'qr_code_scanner',
                title: 'INSTANT EASY PAY',
                bn: 'সহজ ও দ্রুত পেমেন্ট',
                desc: 'Scan bKash or Nagad dynamic QR right on the screen, tap your contactless card, or deposit currency notes into the smart acceptor. Print receipt or send to SMS.',
                footIcon: 'receipt_long',
                foot: 'SMS or Paper Receipt',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="group flex flex-col justify-between bg-white dark:bg-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] p-6 rounded-2xl transition-all duration-300 hover:shadow-lg hover:border-[#28734f]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] dark:bg-[#121412] border border-[#E4DFD3] dark:border-[#333533] flex items-center justify-center text-[#28734f] dark:text-[#f2c66d] shadow-sm group-hover:bg-[#28734f] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                    </div>
                    <span className="font-display text-2xl font-bold text-[#015a38]/40 dark:text-[#f2c66d]/40 tabular-nums">
                      {step.num}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-[#28734f] dark:text-[#8cd6ab] uppercase tracking-wider mb-1">
                    Step {step.num}
                  </div>
                  <h3 className="font-display text-xl text-[#1E231E] dark:text-[#e2e3df] mb-1 font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#28734f] dark:text-[#8cd6ab] mb-3">
                    {step.bn}
                  </p>
                  <p className="text-sm text-[#4F594E] dark:text-[#d1c5b2] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E4DFD3] dark:border-[#333533] flex items-center gap-2 text-[#4F594E] dark:text-[#d1c5b2] text-xs">
                  <span className="material-symbols-outlined text-[#28734f] dark:text-[#8cd6ab] text-sm">
                    {step.footIcon}
                  </span>
                  <span>{step.foot}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Highlighted Friendly Staff Assistance Banner */}
          <div className="bg-gradient-to-r from-[#F5F2EB] via-[#FAF8F5] to-[#F5F2EB] dark:from-[#1a1c1a] dark:via-[#1e201e] dark:to-[#1a1c1a] border border-[#E4DFD3] dark:border-[#333533] p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6 shadow-sm">
            <div className="relative shrink-0">
              <SafeImage
                src={BRAND_ASSETS.staffAvatar}
                alt="Friendly Bangladeshi convenience store staff member Fahim smiling"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover shadow-md ring-4 ring-white dark:ring-[#292a28]"
                fallbackIcon="support_agent"
              />
              <span
                className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-[#28734f] flex items-center justify-center text-white shadow-sm"
                title="Staff on duty"
              >
                <span className="material-symbols-outlined text-xs">verified</span>
              </span>
            </div>

            <div className="flex-1 flex flex-col gap-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 mx-auto sm:mx-0 px-3 py-1 rounded-full bg-[#28734f]/10 dark:bg-[#015a38]/40 border border-[#28734f]/20 text-[#28734f] dark:text-[#8cd6ab] text-xs font-semibold w-max">
                <span className="material-symbols-outlined text-sm">support_agent</span>
                <span>HUMAN ASSISTANCE ALWAYS ON STANDBY</span>
              </div>
              <h4 className="font-display text-xl sm:text-2xl text-[#1E231E] dark:text-[#e2e3df] font-semibold">
                First time at an autonomous self-checkout? We are right by your side!
              </h4>
              <p className="text-sm text-[#4F594E] dark:text-[#d1c5b2] leading-relaxed">
                “আমাদের টিম সদস্য ফাহিম ও সহকর্মীরা সব সময় আপনার পাশে আছেন।” Our smiling store
                floor associate Fahim is standing right next to the counters to guide your scan,
                split payment methods, or bag items gently.
              </p>
            </div>

            <div className="shrink-0">
              <div className="flex items-center gap-3 bg-white dark:bg-[#121412] border border-[#E4DFD3] dark:border-[#333533] px-5 py-3 rounded-2xl shadow-sm">
                <span className="material-symbols-outlined text-[#28734f] dark:text-[#f2c66d] text-3xl">
                  handshake
                </span>
                <div className="flex flex-col text-left">
                  <span className="font-display text-lg font-bold text-[#28734f] dark:text-[#f2c66d] leading-none tabular-nums">
                    0 Sec
                  </span>
                  <span className="text-[11px] text-[#4F594E] dark:text-[#d1c5b2]">
                    Zero Waiting Guarantee
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ONLINE & WHATSAPP HOSTEL DELIVERY FLOW */}
        <section className="flex flex-col gap-8 scroll-mt-36" id="hostel-delivery-guide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4DFD3] dark:border-[#292a28] pb-5">
            <div>
              <span className="text-xs font-semibold text-[#28734f] dark:text-[#8cd6ab] tracking-widest uppercase">
                EXPRESS DORM &amp; DOORSTEP DISPATCH
              </span>
              <h2 className="font-display text-3xl text-[#1E231E] dark:text-[#e2e3df] mt-1 font-semibold">
                Online &amp; WhatsApp Hostel Delivery
              </h2>
              <p className="font-display text-lg text-[#28734f] dark:text-[#f2c66d]">
                অনলাইন ও হোয়াটসঅ্যাপ ডেলিভারি ফ্লো
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenWhatsAppModal}
              className="flex items-center gap-2 bg-[#28734f] hover:bg-[#015a38] text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-sm self-start md:self-auto cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">chat</span>
              <span>Instant WhatsApp (+880 1700-000000)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                num: '1',
                icon: 'touch_app',
                title: 'Browse or Snap a Photo',
                bn: 'ওয়েবসাইট বা হোয়াটসঅ্যাপে তালিকা পাঠান',
                desc: 'Shop through the intuitive catalog right here, or simply write your grocery & snack list on paper, snap a photo with your mobile camera, and send it directly to our verified WhatsApp.',
                noteIcon: 'camera_alt',
                note: 'Bangla handwritten notes & voice notes fully accepted.',
              },
              {
                num: '2',
                icon: 'inventory_2',
                title: '10-Min Fast Pick & Pack',
                bn: '১০ মিনিটে যাচাই ও নিরাপদ প্যাকিং',
                desc: 'Our Sylhet kiosk team receives the order instantly on their terminal. Items are hand-selected, freshness double-checked, cold drinks kept chilled, and packed into moisture-sealed bags.',
                noteIcon: 'timer',
                note: 'Live WhatsApp packing verification notification.',
              },
              {
                num: '3',
                icon: 'two_wheeler',
                title: '20-30 Min Doorstep Drop',
                bn: '২০-৩০ মিনিটে হোস্টেল গেটে ডেলিভারি',
                desc: 'Our local rider dashes to your hostel entrance, campus hall, or apartment gate in 20-30 minutes flat. Pay with Cash on Delivery or scan bKash/Nagad on arrival.',
                noteIcon: 'pin_drop',
                note: 'SUST First Gate, Hall 1-5, Modina Market & Akhalia.',
              },
            ].map((flow) => (
              <div
                key={flow.num}
                className="bg-white dark:bg-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] p-6 sm:p-8 rounded-2xl flex flex-col justify-between shadow-sm hover:border-[#28734f]/40 hover:shadow-md transition-all"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-full bg-[#28734f] text-white font-display text-lg flex items-center justify-center font-bold tabular-nums">
                      {flow.num}
                    </span>
                    <span className="material-symbols-outlined text-[#28734f] dark:text-[#f2c66d] text-2xl">
                      {flow.icon}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-[#1E231E] dark:text-[#e2e3df] font-semibold">
                    {flow.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#28734f] dark:text-[#8cd6ab]">
                    {flow.bn}
                  </p>
                  <p className="text-sm text-[#4F594E] dark:text-[#d1c5b2] leading-relaxed">
                    {flow.desc}
                  </p>
                </div>
                <div className="mt-6 p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#121412] border border-[#E4DFD3] dark:border-[#333533] flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#28734f] dark:text-[#8cd6ab] text-lg">
                    {flow.noteIcon}
                  </span>
                  <span className="text-xs">{flow.note}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Campus Transit Metric Strip */}
          <div className="bg-white dark:bg-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] p-6 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-sm">
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl text-[#28734f] dark:text-[#f2c66d] font-semibold tabular-nums">
                ৳ 150
              </span>
              <span className="text-xs text-[#4F594E] dark:text-[#d1c5b2] uppercase mt-1">
                Minimum Order Only
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl text-[#28734f] dark:text-[#f2c66d] font-semibold tabular-nums">
                ৳ 20
              </span>
              <span className="text-xs text-[#4F594E] dark:text-[#d1c5b2] uppercase mt-1">
                Flat Hostel Delivery Fee
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl text-[#28734f] dark:text-[#f2c66d] font-semibold tabular-nums">
                20-30m
              </span>
              <span className="text-xs text-[#4F594E] dark:text-[#d1c5b2] uppercase mt-1">
                Average Dispatch Speed
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl text-[#1E231E] dark:text-[#e2e3df] font-semibold tabular-nums">
                12:00 AM
              </span>
              <span className="text-xs text-[#4F594E] dark:text-[#d1c5b2] uppercase mt-1">
                Midnight Service Window
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE ACCORDION FAQ */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 text-[#28734f] dark:text-[#8cd6ab] text-xs font-semibold">
              <span className="material-symbols-outlined text-base">help</span>
              <span>GOT QUESTIONS? WE HAVE ANSWERS · সাধারণ জিজ্ঞাসা</span>
            </div>
            <h2 className="font-display text-3xl text-[#1E231E] dark:text-[#e2e3df] font-semibold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#015a38]"
                  >
                    <span className="font-display text-lg text-[#1E231E] dark:text-[#e2e3df] flex items-center gap-3 font-semibold">
                      <span className="material-symbols-outlined text-[#28734f] dark:text-[#f2c66d]">
                        {faq.icon}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    <span
                      className={`material-symbols-outlined transform transition-transform duration-200 text-[#4F594E] dark:text-[#d1c5b2] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0">
                      <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#121412] border border-[#E4DFD3] dark:border-[#333533] text-sm text-[#4F594E] dark:text-[#d1c5b2] leading-relaxed">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Panel */}
        <div className="bg-gradient-to-br from-[#F5F2EB] to-[#EDE8DE] dark:from-[#1a1c1a] dark:to-[#1e201e] border border-[#E4DFD3] dark:border-[#333533] p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
          <div className="flex flex-col gap-3 max-w-xl text-center md:text-left">
            <span className="text-xs font-semibold text-[#28734f] dark:text-[#8cd6ab] uppercase tracking-wider">
              READY TO EXPERIENCE KACHHE?
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#1E231E] dark:text-[#e2e3df] font-semibold">
              Visit the Kiosk or Start an Express Order Now
            </h3>
            <p className="text-sm text-[#4F594E] dark:text-[#d1c5b2] leading-relaxed">
              Explore 180+ dorm essentials, fresh snacks, cold energy drinks, and study gear ready
              for immediate pickup or delivery.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('shop-catalog')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#28734f] hover:bg-[#015a38] text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-transform active:translate-y-0.5 shadow-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">storefront</span>
              <span>Browse Catalog</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('store-locator')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white dark:bg-[#292a28] hover:bg-[#FAF8F5] text-[#1E231E] dark:text-[#e2e3df] border border-[#E4DFD3] dark:border-[#4e4637] px-6 py-3.5 rounded-full text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg text-[#28734f] dark:text-[#f2c66d]">
                pin_drop
              </span>
              <span>Find Kiosk Location</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
