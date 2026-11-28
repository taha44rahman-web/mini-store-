import React, { useState } from 'react';
import { DELIVERY_ZONES, PRODUCTS } from '../data/catalog';
import { DepartmentId, Product } from '../types';
import { SafeImage } from './SafeImage';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-[#FAF8F5] dark:bg-[#1e201e] text-[#181d19] dark:text-[#e2e3df] border border-[#E5E0D5] dark:border-[#4e4637] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
        <div className="bg-white dark:bg-[#121412] p-6 flex items-center justify-center relative">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-contain"
            fallbackLabel={product.name}
          />
          <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] border border-[#E5E0D5] dark:border-[#4e4637] text-[11px] font-bold text-[#015a38] dark:text-[#8cd6ab]">
            {product.shelf} · Code #{product.shortCode}
          </span>
        </div>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-[#576156] dark:text-[#d1c5b2]">
                {product.brand} · {product.unit}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] flex items-center justify-center text-[#576156] dark:text-[#d1c5b2] hover:text-[#181d19] cursor-pointer"
                aria-label="Close product details"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <h3 className="font-display text-2xl font-bold mt-2 leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-[#015a38] dark:text-[#8cd6ab] font-semibold mt-0.5">
              {product.bnName}
            </p>
            <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-3 leading-relaxed">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-semibold text-[#3f4942] dark:text-[#d1c5b2] bg-[#F0EBE1] dark:bg-[#292a28] px-2.5 py-0.5 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#333533] flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                  ৳ {product.price}
                </span>
                {product.mrp && (
                  <span className="text-xs line-through text-[#576156] dark:text-[#9a8f7e] tabular-nums">
                    MRP ৳ {product.mrp}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-[#015a38] dark:text-[#8cd6ab] tabular-nums">
                {product.stock} in Sylhet stock
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-white dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#4e4637] rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold hover:bg-[#F1F5EF] dark:hover:bg-[#292a28] cursor-pointer"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold hover:bg-[#F1F5EF] dark:hover:bg-[#292a28] cursor-pointer"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="flex-1 bg-[#015a38] hover:bg-[#28734f] text-white py-3 px-5 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">add_shopping_cart</span>
                <span>Add · ৳ {product.price * qty}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AisleMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDepartment: (dept: DepartmentId) => void;
}

export const AisleMapModal: React.FC<AisleMapModalProps> = ({
  isOpen,
  onClose,
  onSelectDepartment,
}) => {
  if (!isOpen) return null;

  const aisles: {
    zone: string;
    shelves: string;
    dept: DepartmentId;
    items: string;
    icon: string;
  }[] = [
    {
      zone: 'Chiller #1 & #2 (4°C Cold)',
      shelves: 'North Wall',
      dept: 'snacks-drinks',
      items: 'Mineral Water 1L, Pran Frooto, Cold Brews & Dairy',
      icon: 'ac_unit',
    },
    {
      zone: 'Aisle 1 · Midnight & Noodles',
      shelves: 'Shelf A1 – A4',
      dept: 'instant-meals',
      items: 'Indomie Mi Goreng, Maggi 8-Pack, Knorr Soup, Nescafé',
      icon: 'ramen_dining',
    },
    {
      zone: 'Aisle 2 · Biscuits & Study',
      shelves: 'Shelf B2 – B4, E1 – E2',
      dept: 'stationery',
      items: 'Ring Chips, Pran Potata, A4 Khata, Matador Gel Pens',
      icon: 'menu_book',
    },
    {
      zone: 'Grocery Bay · Rice & Oils',
      shelves: 'Shelf C1 – C6',
      dept: 'groceries',
      items: 'Miniket & Chinigura Rice, Mustard & Soyabean Oil, Sylhet Tea',
      icon: 'grocery',
    },
    {
      zone: 'Care & Hostel Cleaning',
      shelves: 'Shelf D1 – D3, E4 – E6',
      dept: 'personal-care',
      items: 'Dettol, Savlon, Close Up, Aerosol, Vim & Wheel',
      icon: 'clean_hands',
    },
    {
      zone: 'Front Tech Counter',
      shelves: 'Shelf F1 – F2',
      dept: 'accessories',
      items: 'Baseus 20W Type-C Cables & Havit Dual-Port Chargers',
      icon: 'usb',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="SUST Main Gate Kiosk Aisle Map"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-[#FAF8F5] dark:bg-[#1e201e] text-[#181d19] dark:text-[#e2e3df] border border-[#E5E0D5] dark:border-[#4e4637] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#333533] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab]">
              SUST Main Gate Kiosk #01 · Floorplan
            </span>
            <h3 className="font-display text-2xl font-bold mt-1">
              In-Store Aisle &amp; Shelf Locator
            </h3>
            <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-1">
              Tap any aisle zone below to browse products stocked on that exact shelf.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          {aisles.map((aisle) => (
            <button
              key={aisle.zone}
              type="button"
              onClick={() => {
                onSelectDepartment(aisle.dept);
                onClose();
              }}
              className="text-left bg-white dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] hover:border-[#015a38] dark:hover:border-[#f2c66d] p-4 rounded-2xl transition-all flex items-start gap-3.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-[#a7f3c6] flex items-center justify-center shrink-0 group-hover:bg-[#015a38] group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">{aisle.icon}</span>
              </div>
              <div>
                <div className="text-xs font-bold text-[#015a38] dark:text-[#f2c66d]">
                  {aisle.shelves}
                </div>
                <h4 className="font-display text-base font-bold mt-0.5">{aisle.zone}</h4>
                <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-1">{aisle.items}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-[#EAF2EB] dark:bg-[#121412] border border-[#A8C7A5] dark:border-[#015a38] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-[#015a38] dark:text-[#8cd6ab]">
              barcode_scanner
            </span>
            <div>
              <p className="text-xs font-bold">Entrance &amp; 2 Self-Checkout Laser Terminals</p>
              <p className="text-xs text-[#3f4942] dark:text-[#d1c5b2]">
                Hot water kettle station &amp; bKash/Cash acceptor located right beside Exit Gate.
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#015a38] dark:text-[#f2c66d] whitespace-nowrap">
            90-Sec Checkout
          </span>
        </div>
      </div>
    </div>
  );
};

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsAppOrderModal: React.FC<WhatsAppOrderModalProps> = ({ isOpen, onClose }) => {
  const [zone, setZone] = useState(DELIVERY_ZONES[0].name);
  const [hostelRoom, setHostelRoom] = useState('');
  const [listText, setListText] = useState(
    '2x Indomie Mi Goreng\n1x Chilled Mineral Water 1L\n1x A4 Spiral Khata + Gel Pen'
  );
  const [dispatched, setDispatched] = useState(false);

  if (!isOpen) return null;

  const waMessage = encodeURIComponent(
    `Hi KACHHE Sylhet! Quick Hostel List:\n${listText}\n\nZone: ${zone}\nGate/Room: ${hostelRoom || 'Main Gate'}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Handwritten List Express Order"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-[#FAF8F5] dark:bg-[#1e201e] text-[#181d19] dark:text-[#e2e3df] border border-[#E5E0D5] dark:border-[#4e4637] rounded-3xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E5E0D5] dark:border-[#333533]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#28734f] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">chat</span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold">Quick WhatsApp Dispatch</h3>
              <p className="text-xs text-[#576156] dark:text-[#d1c5b2]">
                Send your Bangla or English dorm list directly to Akhalia Hub
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {dispatched ? (
          <div className="py-8 text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-[#015a38] dark:text-[#8cd6ab]">
              mark_chat_read
            </span>
            <h4 className="font-display text-xl font-bold">List Queued at Sylhet Kiosk!</h4>
            <p className="text-sm text-[#576156] dark:text-[#d1c5b2] max-w-sm">
              Our picker is verifying shelf stock for {zone}. You will receive your bill &amp; rider ETA on WhatsApp within 3 minutes.
            </p>
            <button
              type="button"
              onClick={() => {
                setDispatched(false);
                onClose();
              }}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#015a38] text-white text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4 mt-4">
            <div>
              <label className="text-xs font-bold block mb-1.5">Hostel / Delivery Zone</label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full bg-white dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs font-semibold outline-none"
              >
                {DELIVERY_ZONES.map((z) => (
                  <option key={z.id} value={z.name}>
                    {z.name} ({z.etaMinutes})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1.5">Hall Gate / Mess / Phone</label>
              <input
                type="text"
                placeholder="e.g. Shahparan Hall Gate · 01712-XXXXXX"
                value={hostelRoom}
                onChange={(e) => setHostelRoom(e.target.value)}
                className="w-full bg-white dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#015a38]"
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1.5">
                Grocery / Dorm List (Bangla or English)
              </label>
              <textarea
                rows={4}
                value={listText}
                onChange={(e) => setListText(e.target.value)}
                className="w-full bg-white dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl p-3 text-xs outline-none focus:border-[#015a38]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <a
                href={`https://wa.me/8801700000000?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#28734f] hover:bg-[#015a38] text-white py-3 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                <span>Open in WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setDispatched(true)}
                className="flex-1 bg-white dark:bg-[#121412] border border-[#015a38] text-[#015a38] dark:text-[#f2c66d] hover:bg-[#F1F5EF] py-3 px-4 rounded-full text-xs font-bold cursor-pointer"
              >
                Submit Directly to Terminal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface KioskSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KioskSimulatorModal: React.FC<KioskSimulatorModalProps> = ({ isOpen, onClose }) => {
  const [scanned, setScanned] = useState<{ product: Product; qty: number }[]>([
    { product: PRODUCTS[0], qty: 2 },
    { product: PRODUCTS[1], qty: 1 },
  ]);
  const [shortCode, setShortCode] = useState('');
  const [scanMessage, setScanMessage] = useState('Ready: Tap an item or enter 3-digit shelf code');
  const [paidMethod, setPaidMethod] = useState<string | null>(null);

  if (!isOpen) return null;

  const total = scanned.reduce((s, item) => s + item.product.price * item.qty, 0);

  const scanProduct = (product: Product) => {
    setPaidMethod(null);
    setScanned((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setScanMessage(`Scanned #${product.shortCode}: ${product.name} (৳ ${product.price})`);
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const match = PRODUCTS.find((p) => p.shortCode === shortCode.trim());
    if (match) {
      scanProduct(match);
      setShortCode('');
    } else {
      setScanMessage('Code not found. Try 101, 102, 103, 104, 105, 201, or 203.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Self-Checkout Kiosk Terminal Demo"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-[#FAF8F5] dark:bg-[#121412] text-[#181d19] dark:text-[#e2e3df] border border-[#E5E0D5] dark:border-[#4e4637] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Kiosk Header */}
        <div className="bg-[#015a38] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-[#F2C66D]">
              barcode_scanner
            </span>
            <div>
              <h3 className="font-display text-lg font-bold leading-none">
                KACHHE Self-Checkout Terminal #01
              </h3>
              <p className="text-[11px] text-[#a7f3c6] mt-0.5">
                Interactive Simulation · Laser Scanner + 3-Digit Keypad
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left: Quick Shelf Items + Short Code Input */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <form onSubmit={handleCodeSubmit} className="flex gap-2">
              <input
                type="text"
                maxLength={3}
                value={shortCode}
                onChange={(e) => setShortCode(e.target.value)}
                placeholder="Enter 3-digit code (e.g. 104, 105)"
                className="flex-1 bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-full px-4 py-2 text-xs font-semibold outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-[#015a38] text-white text-xs font-bold cursor-pointer"
              >
                Scan Code
              </button>
            </form>

            <div className="bg-[#EAF2EB] dark:bg-[#1e201e] border border-[#A8C7A5] dark:border-[#015a38] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#015a38] dark:text-[#8cd6ab] flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">sensors</span>
              <span>{scanMessage}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PRODUCTS.slice(0, 6).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => scanProduct(p)}
                  className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] hover:border-[#015a38] p-3 rounded-2xl text-left flex items-center gap-2.5 transition-all cursor-pointer"
                >
                  <SafeImage
                    src={p.image}
                    alt={p.name}
                    className="w-10 h-10 rounded-lg object-contain bg-[#FAF8F5] p-0.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-[#015a38] dark:text-[#f2c66d]">
                      #{p.shortCode} · ৳ {p.price}
                    </span>
                    <p className="text-xs font-bold truncate">{p.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Live Receipt & Pay */}
          <div className="md:col-span-5 bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-4 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#E5E0D5] dark:border-[#333533] pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#576156] dark:text-[#d1c5b2]">
                  Live Kiosk Receipt
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setScanned([]);
                    setPaidMethod(null);
                  }}
                  className="text-[11px] text-[#ba1a1a] font-semibold cursor-pointer"
                >
                  Reset
                </button>
              </div>
              <div className="mt-3 flex flex-col gap-2 max-h-48 overflow-y-auto">
                {scanned.length === 0 ? (
                  <p className="text-xs text-[#576156] py-6 text-center">
                    Pass an item over the laser scanner to begin.
                  </p>
                ) : (
                  scanned.map((s) => (
                    <div
                      key={s.product.id}
                      className="flex items-center justify-between text-xs gap-2"
                    >
                      <span className="truncate font-medium">
                        {s.qty}x {s.product.name}
                      </span>
                      <span className="font-bold tabular-nums shrink-0">
                        ৳ {s.product.price * s.qty}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E0D5] dark:border-[#333533]">
              <div className="flex justify-between items-baseline mb-3">
                <span className="text-xs font-bold">Subtotal</span>
                <span className="font-display text-2xl font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                  ৳ {total}
                </span>
              </div>

              {paidMethod ? (
                <div className="p-3 rounded-xl bg-[#EAF2EB] dark:bg-[#015a38]/40 text-[#015a38] dark:text-[#a7f3c6] text-xs font-bold text-center">
                  Paid ৳ {total} via {paidMethod} · SMS Receipt Sent!
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={scanned.length === 0}
                    onClick={() => setPaidMethod('bKash QR')}
                    className="py-2.5 px-3 rounded-full bg-[#015a38] disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                  >
                    Pay bKash QR
                  </button>
                  <button
                    type="button"
                    disabled={scanned.length === 0}
                    onClick={() => setPaidMethod('Cash Note')}
                    className="py-2.5 px-3 rounded-full bg-[#F2C66D] disabled:opacity-40 text-[#181d19] text-xs font-bold cursor-pointer"
                  >
                    Insert Cash
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
