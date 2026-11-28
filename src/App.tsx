import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  AisleMapModal,
  KioskSimulatorModal,
  ProductQuickViewModal,
  WhatsAppOrderModal,
} from './components/KioskModals';
import { PRODUCTS } from './data/catalog';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import {
  AboutPage,
  ContactPage,
  DeliveryPage,
  StoreLocatorPage,
} from './pages/SecondaryPages';
import { ShopCatalogPage } from './pages/ShopCatalogPage';
import { Bundle, CartItem, DepartmentId, PageRoute, Product } from './types';

const CART_STORAGE_KEY = 'kachhe_sylhet_cart_v1';
const THEME_STORAGE_KEY = 'kachhe_sylhet_theme_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [isAisleMapOpen, setIsAisleMapOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [isKioskDemoOpen, setIsKioskDemoOpen] = useState(false);
  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const navigate = (page: PageRoute, department?: DepartmentId) => {
    if (department !== undefined) {
      setSelectedDepartment(department);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addProductToCart = (product: Product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          bnName: product.bnName,
          price: product.price,
          unit: product.unit,
          shelf: product.shelf,
          image: product.image,
          quantity: qty,
        },
      ];
    });
    setToast({
      title: product.name,
      subtitle: `${qty}x · ৳ ${product.price * qty} added to shopping bag`,
    });
  };

  const addBundleToCart = (bundle: Bundle) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === bundle.id);
      if (existing) {
        return prev.map((i) =>
          i.id === bundle.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: bundle.id,
          name: bundle.name,
          price: bundle.price,
          shelf: 'Bundle Pack',
          image: bundle.image,
          quantity: 1,
          isBundle: true,
        },
      ];
    });
    setToast({
      title: bundle.name,
      subtitle: `৳ ${bundle.price} bundle added to shopping bag`,
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const quickAddById = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) addProductToCart(product, 1);
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-[#121412] text-[#181d19] dark:text-[#e2e3df] transition-colors">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        cartTotal={cartTotal}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedDepartment={selectedDepartment}
        onDepartmentSelect={setSelectedDepartment}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
      />

      <main className="flex-1 w-full pt-28">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onAddProduct={addProductToCart}
            onAddBundle={addBundleToCart}
            onInspectProduct={setInspectedProduct}
            onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
            onOpenKioskDemo={() => setIsKioskDemoOpen(true)}
          />
        )}

        {currentPage === 'shop-catalog' && (
          <ShopCatalogPage
            selectedDepartment={selectedDepartment}
            onSelectDepartment={setSelectedDepartment}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onAddProduct={addProductToCart}
            onInspectProduct={setInspectedProduct}
            onOpenAisleMap={() => setIsAisleMapOpen(true)}
            onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
            onOpenCart={() => setIsCartOpen(true)}
            onNavigate={navigate}
            cartItems={cartItems}
          />
        )}

        {currentPage === 'how-it-works' && (
          <HowItWorksPage
            onNavigate={navigate}
            onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
            onOpenKioskDemo={() => setIsKioskDemoOpen(true)}
          />
        )}

        {currentPage === 'hostel-delivery' && (
          <DeliveryPage
            onNavigate={navigate}
            onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
            onOpenKioskDemo={() => setIsKioskDemoOpen(true)}
          />
        )}

        {currentPage === 'about-us' && (
          <AboutPage
            onNavigate={navigate}
            onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
            onOpenKioskDemo={() => setIsKioskDemoOpen(true)}
          />
        )}

        {currentPage === 'store-locator' && (
          <StoreLocatorPage
            onNavigate={navigate}
            onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
            onOpenKioskDemo={() => setIsKioskDemoOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)} />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenWhatsAppModal={() => setIsWhatsAppModalOpen(true)}
      />

      {/* Interactive Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-[#015a38] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-[#28734f]"
        >
          <span className="material-symbols-outlined text-[#F2C66D] text-xl">check_circle</span>
          <div>
            <p className="text-[13px] font-bold text-white">{toast.title}</p>
            <p className="text-[12px] text-[#a7f3c6]">{toast.subtitle}</p>
          </div>
        </div>
      )}

      {/* Slide-Over Shopping Bag & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCartItems([])}
        onQuickAddProduct={quickAddById}
      />

      {/* Modals */}
      <ProductQuickViewModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={addProductToCart}
      />

      <AisleMapModal
        isOpen={isAisleMapOpen}
        onClose={() => setIsAisleMapOpen(false)}
        onSelectDepartment={(dept) => {
          setSelectedDepartment(dept);
          setCurrentPage('shop-catalog');
        }}
      />

      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
      />

      <KioskSimulatorModal
        isOpen={isKioskDemoOpen}
        onClose={() => setIsKioskDemoOpen(false)}
      />
    </div>
  );
}
