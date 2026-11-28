import React, { useState } from 'react';
import { DELIVERY_ZONES, PRODUCTS, STORE_LOCATIONS } from '../data/catalog';
import { CartItem } from '../types';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onQuickAddProduct: (productId: string) => void;
}

type FulfillmentMode = 'delivery' | 'kiosk-pickup';
type PaymentMethod = 'bKash' | 'Nagad' | 'Rocket' | 'Cash on Delivery' | 'Card';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onQuickAddProduct,
}) => {
  const [mode, setMode] = useState<FulfillmentMode>('delivery');
  const [selectedZoneId, setSelectedZoneId] = useState(DELIVERY_ZONES[0].id);
  const [selectedKioskId, setSelectedKioskId] = useState(STORE_LOCATIONS[0].id);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [hostelDetail, setHostelDetail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bKash');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderCode: string;
    total: number;
    mode: FulfillmentMode;
    zoneName: string;
    payment: PaymentMethod;
  } | null>(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const activeZone = DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0];
  const activeKiosk = STORE_LOCATIONS.find((k) => k.id === selectedKioskId) ?? STORE_LOCATIONS[0];
  const deliveryFee = mode === 'delivery' && items.length > 0 ? (subtotal >= 500 ? 0 : activeZone.fee) : 0;
  const grandTotal = subtotal + deliveryFee;
  const belowMinOrder = mode === 'delivery' && subtotal > 0 && subtotal < activeZone.minOrder;

  const quickSuggestions = PRODUCTS.filter((p) => p.isExpress).slice(0, 3);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (items.length === 0) return;
    if (belowMinOrder) {
      setFormError(`Minimum hostel delivery order is ৳ ${activeZone.minOrder}. Add ৳ ${activeZone.minOrder - subtotal} more or switch to Kiosk Pickup.`);
      return;
    }
    if (mode === 'delivery' && (!customerName.trim() || !phone.trim() || !hostelDetail.trim())) {
      setFormError('Please enter your name, phone number, and hostel/room gate detail.');
      return;
    }

    const orderCode = `KCH-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderCode,
      total: grandTotal,
      mode,
      zoneName: mode === 'delivery' ? activeZone.name : activeKiosk.name,
      payment: paymentMethod,
    });
    onClearCart();
  };

  const resetAndClose = () => {
    setConfirmedOrder(null);
    setFormError('');
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Hi KACHHE Sylhet! Order Summary:\n` +
      items.map((i) => `• ${i.name} x${i.quantity} = ৳${i.price * i.quantity}`).join('\n') +
      `\nSubtotal: ৳${subtotal}\nDelivery: ${activeZone.name}\nPayment: ${paymentMethod}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
    >
      <div className="fixed inset-0" onClick={resetAndClose} />
      <aside className="relative w-full max-w-md bg-[#FAF8F5] dark:bg-[#121412] text-[#181d19] dark:text-[#e2e3df] h-full shadow-2xl border-l border-[#E5E0D5] dark:border-[#292a28] flex flex-col z-10">
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#E5E0D5] dark:border-[#292a28] bg-white dark:bg-[#1a1c1a] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#015a38] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">shopping_bag</span>
            </span>
            <div>
              <h2 className="font-display text-xl font-bold leading-none">Your Shopping Bag</h2>
              <p className="text-xs text-[#576156] dark:text-[#d1c5b2] mt-1 tabular-nums">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} · Sylhet Akhalia Hub
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full bg-[#F1F5EF] dark:bg-[#292a28] flex items-center justify-center text-[#576156] dark:text-[#d1c5b2] hover:text-[#181d19] cursor-pointer"
            aria-label="Close shopping bag"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
          {confirmedOrder ? (
            <div className="bg-white dark:bg-[#1e201e] border border-[#A8C7A5] dark:border-[#015a38] rounded-3xl p-6 text-center flex flex-col items-center gap-4 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#EAF2EB] dark:bg-[#015a38] text-[#015a38] dark:text-[#a7f3c6] flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab]">
                  Order Confirmed
                </p>
                <h3 className="font-display text-2xl font-bold mt-1">
                  Order #{confirmedOrder.orderCode}
                </h3>
                <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-1">
                  {confirmedOrder.mode === 'delivery'
                    ? `Preparing dispatch to ${confirmedOrder.zoneName}. Rider ETA: 20–25 mins.`
                    : `Synced to ${confirmedOrder.zoneName}. Ready for self-checkout laser pickup!`}
                </p>
              </div>

              <div className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-4 text-left text-sm flex flex-col gap-2">
                <div className="flex justify-between">
                  <span className="text-[#576156] dark:text-[#d1c5b2]">Total Payable</span>
                  <span className="font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                    ৳ {confirmedOrder.total}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#576156] dark:text-[#d1c5b2]">Payment Method</span>
                  <span className="font-semibold">{confirmedOrder.payment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#576156] dark:text-[#d1c5b2]">Receipt SMS</span>
                  <span className="font-semibold text-[#015a38] dark:text-[#8cd6ab]">Sent</span>
                </div>
              </div>

              {confirmedOrder.mode === 'kiosk-pickup' && (
                <div className="w-full bg-[#F1F5EF] dark:bg-[#1a1c1a] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-4 flex items-center gap-3 text-left">
                  <span className="material-symbols-outlined text-4xl text-[#015a38] dark:text-[#f2c66d]">
                    qr_code_2
                  </span>
                  <div>
                    <p className="text-xs font-bold">Kiosk Terminal Sync Code</p>
                    <p className="text-xs text-[#576156] dark:text-[#d1c5b2]">
                      Tap <strong className="text-[#015a38] dark:text-[#f2c66d]">{confirmedOrder.orderCode}</strong> on any KACHHE self-checkout screen.
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full bg-[#015a38] hover:bg-[#28734f] text-white py-3 rounded-full font-bold text-sm cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-8 gap-4">
              <div className="w-16 h-16 rounded-full bg-[#F1F5EF] dark:bg-[#1e201e] flex items-center justify-center text-[#015a38] dark:text-[#f2c66d]">
                <span className="material-symbols-outlined text-3xl">shopping_basket</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">Your bag is empty</h3>
                <p className="text-sm text-[#576156] dark:text-[#d1c5b2] mt-1 max-w-xs">
                  Add hostel snacks, cold water, or study gear for 20-minute SUST campus delivery.
                </p>
              </div>

              <div className="w-full mt-4 text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab] mb-2">
                  1-Tap Express Picks
                </p>
                <div className="flex flex-col gap-2">
                  {quickSuggestions.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <SafeImage
                          src={p.image}
                          alt={p.name}
                          className="w-11 h-11 rounded-xl object-contain bg-[#FAF8F5] p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{p.name}</p>
                          <p className="text-xs text-[#015a38] dark:text-[#f2c66d] font-bold tabular-nums">
                            ৳ {p.price}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onQuickAddProduct(p.id)}
                        className="px-3 py-1.5 rounded-full bg-[#28734f] hover:bg-[#015a38] text-white text-xs font-bold shrink-0 cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Fulfillment Mode Switcher */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F0EBE1] dark:bg-[#1e201e] rounded-full border border-[#E5E0D5] dark:border-[#333533]">
                <button
                  type="button"
                  onClick={() => setMode('delivery')}
                  className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    mode === 'delivery'
                      ? 'bg-[#015a38] text-white shadow-sm'
                      : 'text-[#576156] dark:text-[#d1c5b2]'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">moped</span>
                  <span>Hostel Delivery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('kiosk-pickup')}
                  className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    mode === 'kiosk-pickup'
                      ? 'bg-[#015a38] text-white shadow-sm'
                      : 'text-[#576156] dark:text-[#d1c5b2]'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">qr_code_scanner</span>
                  <span>Kiosk Pickup</span>
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-3 flex items-center gap-3"
                  >
                    <SafeImage
                      src={item.image || ''}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-contain bg-[#FAF8F5] dark:bg-[#121412] p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold truncate">{item.name}</h4>
                      <p className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">
                        {item.shelf || 'Sylhet Stock'} · ৳ {item.price} each
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-full px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold hover:bg-[#E5E0D5] dark:hover:bg-[#292a28] cursor-pointer"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold hover:bg-[#E5E0D5] dark:hover:bg-[#292a28] cursor-pointer"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-bold text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                            ৳ {item.price * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="text-[#576156] hover:text-[#ba1a1a] cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery / Kiosk Details Form */}
              <form id="cart-checkout-form" onSubmit={handleCheckout} className="flex flex-col gap-3">
                {mode === 'delivery' ? (
                  <div className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-4 flex flex-col gap-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab]">
                      Hostel Delivery Destination
                    </p>
                    <select
                      value={selectedZoneId}
                      onChange={(e) => setSelectedZoneId(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs font-semibold outline-none"
                    >
                      {DELIVERY_ZONES.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name} ({z.etaMinutes})
                        </option>
                      ))}
                    </select>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#015a38]"
                      />
                      <input
                        type="tel"
                        placeholder="Phone (017...)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#015a38]"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Hall / Building / Room or Gate (e.g. Shahparan Hall Gate)"
                      value={hostelDetail}
                      onChange={(e) => setHostelDetail(e.target.value)}
                      className="bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#015a38]"
                    />
                  </div>
                ) : (
                  <div className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-4 flex flex-col gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab]">
                      Select Pickup Kiosk
                    </p>
                    <select
                      value={selectedKioskId}
                      onChange={(e) => setSelectedKioskId(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#121412] border border-[#E5E0D5] dark:border-[#333533] rounded-xl px-3 py-2 text-xs font-semibold outline-none"
                    >
                      {STORE_LOCATIONS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.walkDistance})
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-[#576156] dark:text-[#d1c5b2]">
                      Zero delivery fee · Pick up packed bag or scan QR at kiosk terminal.
                    </p>
                  </div>
                )}

                {/* Payment Method */}
                <div className="bg-white dark:bg-[#1e201e] border border-[#E5E0D5] dark:border-[#333533] rounded-2xl p-4 flex flex-col gap-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#015a38] dark:text-[#8cd6ab]">
                    Payment Method
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['bKash', 'Nagad', 'Rocket', 'Cash on Delivery', 'Card'] as PaymentMethod[]).map(
                      (pm) => (
                        <button
                          key={pm}
                          type="button"
                          onClick={() => setPaymentMethod(pm)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                            paymentMethod === pm
                              ? 'bg-[#015a38] text-white border-[#015a38]'
                              : 'bg-[#FAF8F5] dark:bg-[#121412] text-[#3f4942] dark:text-[#d1c5b2] border-[#E5E0D5] dark:border-[#333533]'
                          }`}
                        >
                          {pm}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-[#ffdad6] text-[#93000a] text-xs font-semibold">
                    {formError}
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {items.length > 0 && !confirmedOrder && (
          <div className="p-5 border-t border-[#E5E0D5] dark:border-[#292a28] bg-white dark:bg-[#1a1c1a] flex flex-col gap-3">
            <div className="flex flex-col gap-1 text-xs">
              <div className="flex justify-between text-[#576156] dark:text-[#d1c5b2]">
                <span>Items Subtotal</span>
                <span className="tabular-nums font-semibold">৳ {subtotal}</span>
              </div>
              <div className="flex justify-between text-[#576156] dark:text-[#d1c5b2]">
                <span>
                  {mode === 'delivery'
                    ? subtotal >= 500
                      ? 'Hostel Delivery (Free over ৳500)'
                      : 'Flat Hostel Delivery'
                    : 'Kiosk Self-Pickup'}
                </span>
                <span className="tabular-nums font-semibold">
                  {deliveryFee === 0 ? 'FREE' : `৳ ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-[#E5E0D5] dark:border-[#292a28]">
                <span>Total Payable</span>
                <span className="font-display text-xl text-[#015a38] dark:text-[#f2c66d] tabular-nums">
                  ৳ {grandTotal}
                </span>
              </div>
            </div>

            {belowMinOrder && (
              <p className="text-[11px] text-[#93000a] dark:text-[#ffb4ab] font-semibold">
                Add ৳ {activeZone.minOrder - subtotal} more for Hostel Delivery (min ৳{' '}
                {activeZone.minOrder}), or switch to Kiosk Pickup.
              </p>
            )}

            <div className="flex gap-2">
              <a
                href={`https://wa.me/8801700000000?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 rounded-full bg-[#EAF2EB] dark:bg-[#1e201e] border border-[#A8C7A5] dark:border-[#4e4637] text-[#015a38] dark:text-[#8cd6ab] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-sm">chat</span>
                <span>WhatsApp</span>
              </a>
              <button
                type="submit"
                form="cart-checkout-form"
                className="flex-1 bg-[#015a38] hover:bg-[#28734f] text-white py-3 px-4 rounded-full text-sm font-bold shadow-md transition-colors cursor-pointer"
              >
                Place Order · ৳ {grandTotal}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
