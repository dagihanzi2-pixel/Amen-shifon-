import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AboutAndContact } from './components/AboutAndContact';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutModal } from './components/CheckoutModal';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { DEFAULT_PRODUCTS } from './data/amenChiffonData';
import type { CartItem, CustomerUser, Order, Product } from './types/store';
import {
  loadCustomerUser,
  loadOrders,
  loadProducts,
  saveCustomerUser,
  saveOrders,
  saveProducts,
} from './utils/storage';

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => loadProducts());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<CustomerUser | null>(() => loadCustomerUser());

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === size
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
    showToast(`"${product.name}" (${size}) ወደ ቅርጫት ገብቷል!`);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleOrderSubmitted = (newOrder: Order) => {
    setOrders((prev) => {
      const next = [newOrder, ...prev];
      saveOrders(next);
      return next;
    });
    setCart([]);
    showToast('ትዕዛዝዎ በተሳካ ሁኔታ ተልኳል! እናመሰግናለን።');
  };

  const handleApproveOrder = (orderId: string) => {
    setOrders((prev) => {
      const next = prev.map((o) =>
        o.id === orderId ? { ...o, status: 'ተረጋግጧል' as const } : o
      );
      saveOrders(next);
      return next;
    });
    showToast('ትዕዛዙ ጸድቋል! አሁን ለደንበኛው መላክ ይችላሉ።');
  };

  const handleAddDresses = (newDresses: Product[]) => {
    setProducts((prev) => {
      const next = [...newDresses, ...prev];
      const saved = saveProducts(next);
      if (!saved.ok) {
        showToast('የማከማቻ ቦታ ሞልቷል! ጥቂት የቆዩ ፎቶዎችን ሰርዘው ይሞክሩ።');
      }
      return saved.items;
    });
  };

  const handleAddPerfumes = (newPerfumes: Product[]) => {
    setProducts((prev) => {
      const existingPerfumes = prev.filter((p) => p.category === 'perfume');
      const otherItems = prev.filter((p) => p.category !== 'perfume');
      const next = [...newPerfumes, ...existingPerfumes, ...otherItems];
      const saved = saveProducts(next);
      if (!saved.ok) {
        showToast('የማከማቻ ቦታ ሞልቷል! ጥቂት የቆዩ ፎቶዎችን ሰርዘው ይሞክሩ።');
      }
      return saved.items;
    });
  };

  const handleDeleteProduct = (productId: number) => {
    const target = products.find((p) => p.id === productId);
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      const saved = saveProducts(next);
      return saved.items;
    });
    if (target) {
      showToast(`"${target.name}" ከዌብሳይቱ ተነስቷል።`);
    }
  };

  const handleLogin = (loggedInUser: CustomerUser) => {
    setUser(loggedInUser);
    saveCustomerUser(loggedInUser);
    showToast(`እንኳን ደህና መጡ ${loggedInUser.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    saveCustomerUser(null);
    showToast('ከመለያዎ ወጥተዋል።');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const featuredProduct = products[0] ?? DEFAULT_PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFCF9] text-[#260D16]">
      <Navbar
        cartCount={cartCount}
        user={user}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <Hero
          featuredProduct={featuredProduct}
          onBrowseCollection={() => scrollToSection('collection')}
          onViewAbout={() => scrollToSection('about')}
          onAddFeatured={(product) =>
            handleAddToCart(product, product.category === 'perfume' ? '100ml' : 'M')
          }
        />

        <CatalogSection products={products} onAddToCart={handleAddToCart} />

        <AboutAndContact onShowToast={showToast} />
      </main>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onSubmitOrder={handleOrderSubmitted}
        onShowToast={showToast}
      />

      <AuthModal
        open={authOpen}
        user={user}
        onClose={() => setAuthOpen(false)}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <AdminDashboard
        open={adminOpen}
        products={products}
        orders={orders}
        onClose={() => setAdminOpen(false)}
        onApproveOrder={handleApproveOrder}
        onAddDresses={handleAddDresses}
        onAddPerfumes={handleAddPerfumes}
        onDeleteProduct={handleDeleteProduct}
        onShowToast={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#260D16] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#D4AF37]/50 flex items-center gap-3 text-xs sm:text-sm font-medium max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
