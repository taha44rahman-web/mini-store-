import React, { useState } from 'react';
import { BRAND_ASSETS, DELIVERY_ZONES, STORE_LOCATIONS } from '../data/catalog';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface SecondaryPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsAppModal: () => void;
  onOpenKioskDemo: () => void;
}

export const DeliveryPage: React.FC<SecondaryPageProps> = ({
  onNavigate,
  onOpenWhatsAppModal,
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState(DELIVERY_ZONES[0].id);
  const activeZone = DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#292a28] pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#015a38] dark:text-[#8cd6ab]">
            HOSTEL EXPRESS DISPATCH · হোস্টেল ডেলিভারি
          </span>
          <h1 className="font-display text-4xl font-bold mt-1">
            20–30 Min Sylhet Hostel &amp; Mess Delivery
          </h1>
          <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-2 max-w-2xl">
            Check live rider dispatch speed for your campus hall, mess lane, or Akhalia apartment.
            Minimum order ৳ 150 with flat ৳ 20 delivery (Free over ৳ 500).
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenWhatsAppModal}
          className="px-6 py-3 rounded-full bg-[#015a38] hover:bg-[#28734f] text-white text-xs font-bold flex items-center gap-2 shadow-sm self-start md:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">chat</span>
          <span>Send Handwritten List</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 flex flex-col gap-3">
          {DELIVERY_ZONES.map((zone) => {
            const active = zone.id === selectedZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelectedZoneId(zone.id)}
                className={`text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                  active
                    ? 'bg-[#EAF2EB] dark:bg-[#015a38]/30 border-[#015a38] dark:border-[#f2c66d] shadow-sm'
                    : 'bg-white dark:bg-[#1e201e] border-[#E5E0D5] dark:border-[#333533] hover:border-[#28734f]'
                }`}
              >
                <div>
                  <h3 className="font-display text-lg font-bold">{zone.name}</h3>
                  <p className="text-xs text-[#015a38] dark:text-[#8cd6ab] font-semibold mt-0.5">
                    {zone.bnName}
                  </p>
                  <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-1">
                    Drop Point: {zone.dropPoint}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-display text-xl font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                    {zone.etaMinutes}
                  </span>
                  <div className="text-[11px] text-[#576156] dark:text-[#d1c5b2] tabular-nums">
                    {zone.ridersOnline} riders nearby
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab]">
              Selected Zone Dispatch Summary
            </span>
            <h2 className="font-display text-2xl font-bold mt-1">{activeZone.name}</h2>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3.5 rounded-2xl">
                <div className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">Estimated ETA</div>
                <div className="font-display text-xl font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                  {activeZone.etaMinutes}
                </div>
              </div>
              <div className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3.5 rounded-2xl">
                <div className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">Delivery Fee</div>
                <div className="font-display text-xl font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                  ৳ {activeZone.fee}
                </div>
              </div>
              <div className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3.5 rounded-2xl">
                <div className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">Minimum Order</div>
                <div className="font-display text-xl font-bold tabular-nums">
                  ৳ {activeZone.minOrder}
                </div>
              </div>
              <div className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] p-3.5 rounded-2xl">
                <div className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">Service Window</div>
                <div className="font-display text-xl font-bold tabular-nums">8 AM – 12 AM</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('shop-catalog')}
              className="w-full py-3 rounded-full bg-[#015a38] hover:bg-[#28734f] text-white text-sm font-bold cursor-pointer"
            >
              Shop Essentials for This Zone
            </button>
            <button
              type="button"
              onClick={onOpenWhatsAppModal}
              className="w-full py-3 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] border border-[#E5E0D5] dark:border-[#4e4637] text-xs font-bold cursor-pointer"
            >
              Order via WhatsApp Photo / Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AboutPage: React.FC<SecondaryPageProps> = ({ onNavigate, onOpenKioskDemo }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col gap-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#015a38] dark:text-[#8cd6ab]">
            ABOUT KACHHE · আমাদের গল্প
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight [text-wrap:balance]">
            Built for Sylhet Students &amp; Neighborhoods — Close to Every Need.
          </h1>
          <p className="text-base text-[#576156] dark:text-[#d1c5b2] leading-relaxed">
            KACHHE (কাছে) started near SUST Akhalia Gate with a simple promise: students and local
            families shouldn&apos;t have to travel far or bargain over basic groceries at midnight.
            By combining tidy, climate-controlled self-checkout micro-stores with 20-minute EV and
            bicycle hostel runners, everyday essentials stay genuinely close.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('shop-catalog')}
              className="px-6 py-3 rounded-full bg-[#015a38] text-white text-sm font-bold cursor-pointer"
            >
              Explore 180+ Essentials
            </button>
            <button
              type="button"
              onClick={onOpenKioskDemo}
              className="px-6 py-3 rounded-full bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] text-sm font-bold cursor-pointer"
            >
              Try Kiosk Self-Scan
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#E5E0D5] dark:border-[#333533] shadow-md bg-white dark:bg-[#1e201e]">
          <SafeImage
            src={BRAND_ASSETS.heroKiosk}
            alt="KACHHE Sylhet Storefront Interior"
            className="w-full h-80 object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: 'verified',
            title: '100% Fixed MRP Transparency',
            desc: 'Every single biscuit, noodle pack, and stationery item is sold at printed MRP or lower—never inflated late-night pricing.',
          },
          {
            icon: 'ac_unit',
            title: 'Cold-Chain & Freshness Checks',
            desc: 'Beverages and dairy chillers are temperature-logged every 2 hours, and shelf expiry dates are verified daily by our floor hosts.',
          },
          {
            icon: 'handshake',
            title: 'Human Hospitality + Smart Tech',
            desc: 'Laser self-checkout takes under 90 seconds, while friendly Sylhet associates like Fahim are always steps away if you prefer help.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl p-6 shadow-sm"
          >
            <span className="material-symbols-outlined text-3xl text-[#015a38] dark:text-[#f2c66d]">
              {card.icon}
            </span>
            <h3 className="font-display text-xl font-bold mt-3">{card.title}</h3>
            <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-2 leading-relaxed">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const StoreLocatorPage: React.FC<SecondaryPageProps> = ({
  onNavigate,
  onOpenKioskDemo,
}) => {
  const [selectedId, setSelectedId] = useState(STORE_LOCATIONS[0].id);
  const activeStore = STORE_LOCATIONS.find((s) => s.id === selectedId) ?? STORE_LOCATIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col gap-10">
      <div className="border-b border-[#E5E0D5] dark:border-[#292a28] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#015a38] dark:text-[#8cd6ab]">
            SYLHET SMART MICRO-STORES
          </span>
          <h1 className="font-display text-4xl font-bold mt-1">
            Find Your Nearest KACHHE Kiosk
          </h1>
          <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-1">
            3 active Sylhet micro-hubs serving SUST campus, Station Road, and Modina Market.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenKioskDemo}
          className="px-5 py-2.5 rounded-full bg-[#015a38] text-white text-xs font-bold flex items-center gap-2 self-start md:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">barcode_scanner</span>
          <span>Preview Self-Checkout Screen</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 flex flex-col gap-4">
          {STORE_LOCATIONS.map((store) => {
            const active = store.id === selectedId;
            return (
              <button
                key={store.id}
                type="button"
                onClick={() => setSelectedId(store.id)}
                className={`text-left p-5 rounded-3xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#1e201e] border-[#015a38] dark:border-[#f2c66d] shadow-md'
                    : 'bg-[#FAF8F5] dark:bg-[#1a1c1a] border-[#E5E0D5] dark:border-[#333533] hover:border-[#28734f]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#015a38] dark:text-[#8cd6ab]">
                    {store.walkDistance}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#28734f] text-white text-[10px] font-bold">
                    {store.status}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold mt-1.5">{store.name}</h3>
                <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-1">{store.address}</p>
                <div className="mt-3 text-[11px] font-semibold text-[#3f4942] dark:text-[#d1c5b2] flex items-center gap-3">
                  <span>{store.hours}</span>
                  <span aria-hidden="true">·</span>
                  <span>{store.kiosksActive} Kiosks</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="relative rounded-3xl overflow-hidden border border-[#E5E0D5] dark:border-[#333533] h-72 shadow-sm">
            <SafeImage
              src={BRAND_ASSETS.sylhetMapPlate}
              alt={activeStore.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-[#1e201e]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E5E0D5] dark:border-[#4e4637] flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold">{activeStore.name}</p>
                <p className="text-xs text-[#576156] dark:text-[#d1c5b2]">{activeStore.address}</p>
              </div>
              <a
                href="https://maps.google.com/?q=SUST+Akhalia+Sylhet"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#015a38] text-white text-xs font-bold shrink-0"
              >
                Open Maps
              </a>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl p-6">
            <h3 className="font-display text-xl font-bold">{activeStore.bnName}</h3>
            <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-1">
              {activeStore.chillers} · Direct Helpline: {activeStore.phone}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {activeStore.highlights.map((h) => (
                <div
                  key={h}
                  className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl p-3 text-xs font-semibold flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm text-[#015a38] dark:text-[#8cd6ab]">
                    check_circle
                  </span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop-catalog')}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#015a38] text-white text-xs font-bold cursor-pointer"
            >
              Browse Live Stock at This Hub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC<{ onOpenWhatsAppModal: () => void }> = ({
  onOpenWhatsAppModal,
}) => {
  const [topic, setTopic] = useState('Request a Dorm Product');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-12 py-12 flex flex-col gap-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#015a38] dark:text-[#8cd6ab]">
          DIRECT ASSISTANCE · যোগাযোগ
        </span>
        <h1 className="font-display text-4xl font-bold mt-1">Contact Sylhet Kiosk Support</h1>
        <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-2">
          Need an instant replacement, want to request a hostel product, or report a terminal
          receipt issue? Our local team responds within minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl p-6 shadow-sm flex flex-col gap-4">
            <h2 className="font-display text-xl font-bold">Instant Channels</h2>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#015a38] dark:text-[#f2c66d]">
                call
              </span>
              <div>
                <p className="text-xs font-bold">Sylhet Helpline (8 AM – 12 AM)</p>
                <p className="text-sm text-[#576156] dark:text-[#d1c5b2]">+880 1700-000000</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#015a38] dark:text-[#f2c66d]">
                mail
              </span>
              <div>
                <p className="text-xs font-bold">Email Desk</p>
                <p className="text-sm text-[#576156] dark:text-[#d1c5b2]">sylhet@kachhe.store</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenWhatsAppModal}
              className="mt-2 w-full py-3 rounded-full bg-[#28734f] hover:bg-[#015a38] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">chat</span>
              <span>Start WhatsApp Dispatch Chat</span>
            </button>
          </div>
        </div>

        <div className="md:col-span-7 bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-3xl p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="py-8 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-4xl text-[#015a38] dark:text-[#8cd6ab]">
                check_circle
              </span>
              <h3 className="font-display text-2xl font-bold">Message Received!</h3>
              <p className="text-sm text-[#576156] dark:text-[#d1c5b2] max-w-sm">
                Thank you, {name}. Our SUST Gate floor supervisor has received your request ({topic})
                and will follow up shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#015a38] text-white text-xs font-bold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h2 className="font-display text-xl font-bold">Send a Note to Our Hub</h2>
              <div>
                <label className="text-xs font-bold block mb-1">Topic</label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2.5 text-xs font-semibold outline-none"
                >
                  <option>Request a Dorm Product</option>
                  <option>Hostel Delivery Status</option>
                  <option>Report Kiosk Machine Issue</option>
                  <option>Instant Replacement Request</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rafiq Ahmed"
                    className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#015a38]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#015a38]"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold block mb-1">Details</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write product name, kiosk number, or order feedback..."
                  className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl p-3 text-xs outline-none focus:border-[#015a38]"
                />
              </div>
              <button
                type="submit"
                className="py-3 rounded-full bg-[#015a38] hover:bg-[#28734f] text-white text-sm font-bold cursor-pointer"
              >
                Submit Support Note
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
