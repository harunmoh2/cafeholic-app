import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { CartEntry, OrderDetails } from '../utils/whatsapp';
import { OrderFormContent } from './OrderFormContent';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  totalAmount: number;
  totalItems: number;
  orderDetails: OrderDetails;
  onUpdateDetails: (patch: Partial<OrderDetails>) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  totalAmount,
  totalItems,
  orderDetails,
  onUpdateDetails,
  onIncrement,
  onDecrement,
  onRemoveItem,
  onClearCart,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#F5EFE6] p-4 sm:p-6 shadow-2xl pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#1E140E]/20 sm:hidden"
        />

        <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#1E140E]/10 pb-3">
          <h2
            id="cart-drawer-title"
            className="font-display text-xl font-extrabold text-[#1E140E]"
          >
            مراجعة الطلب وإرساله عبر واتساب
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#4E3B2E] transition-colors hover:bg-[#EAE0D1] hover:text-[#1E140E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <OrderFormContent
          cart={cart}
          totalAmount={totalAmount}
          totalItems={totalItems}
          orderDetails={orderDetails}
          onUpdateDetails={onUpdateDetails}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onRemoveItem={onRemoveItem}
          onClearCart={onClearCart}
          idPrefix="drawer"
        />
      </div>
    </div>
  );
};
