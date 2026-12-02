import { useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { FloatingCartBar } from './components/FloatingCartBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OrderFormContent } from './components/OrderFormContent';
import { OfflineIndicator } from './components/PWAInstallButton';
import { MENU_ITEMS, MenuItem } from './data/menuData';
import { CartEntry, OrderDetails } from './utils/whatsapp';

export default function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    customerName: '',
    phoneNumber: '',
    orderType: 'طلب من المنيو',
    notes: '',
  });

  const cart: CartEntry[] = useMemo(() => {
    return MENU_ITEMS.filter((item) => (quantities[item.id] || 0) > 0).map((item) => ({
      item,
      quantity: quantities[item.id],
    }));
  }, [quantities]);

  const totalItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cart]
  );

  const handleIncrement = (item: MenuItem) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  const handleDecrement = (itemId: string) => {
    setQuantities((prev) => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleClearCart = () => {
    setQuantities({});
  };

  const handleUpdateDetails = (patch: Partial<OrderDetails>) => {
    setOrderDetails((prev) => ({ ...prev, ...patch }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookTable = () => {
    handleUpdateDetails({ orderType: 'حجز طاولة' });
    scrollToSection('order');
  };

  return (
    <div className="min-h-screen bg-[#160F0B] text-[#F6EFE6]" dir="rtl">
      <Header totalItems={totalItems} onOpenCart={() => setIsDrawerOpen(true)} />
      <OfflineIndicator />

      <main>
        <HeroSection
          onExploreMenu={() => scrollToSection('menu')}
          onBookTable={handleBookTable}
        />

        <MenuSection
          quantities={quantities}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />

        {/* Direct Order & Table Booking Section */}
        <section
          id="order"
          aria-labelledby="order-heading"
          className="border-t border-[#1E140E]/10 bg-[#F5EFE6] py-12 sm:py-16 text-[#1E140E]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8">
              <p className="text-xs sm:text-sm font-semibold text-[#9A6E21]">
                طلب سريع أو حجز مسبق
              </p>
              <h2
                id="order-heading"
                className="mt-1 font-display text-2xl font-extrabold text-[#1E140E] sm:text-3xl"
              >
                إتمام الطلب عبر واتساب
              </h2>
            </div>

            <OrderFormContent
              cart={cart}
              totalAmount={totalAmount}
              totalItems={totalItems}
              orderDetails={orderDetails}
              onUpdateDetails={handleUpdateDetails}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              idPrefix="inline"
            />
          </div>
        </section>
      </main>

      <Footer hasFloatingCart={totalItems > 0} />

      <FloatingCartBar
        totalItems={totalItems}
        totalAmount={totalAmount}
        onOpenCart={() => setIsDrawerOpen(true)}
      />

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        cart={cart}
        totalAmount={totalAmount}
        totalItems={totalItems}
        orderDetails={orderDetails}
        onUpdateDetails={handleUpdateDetails}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
