import React from 'react';
import { ChevronLeft, ShoppingBag } from 'lucide-react';

interface FloatingCartBarProps {
  totalItems: number;
  totalAmount: number;
  onOpenCart: () => void;
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({
  totalItems,
  totalAmount,
  onOpenCart,
}) => {
  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-[#D4A857]/25 bg-[#160F0B]/95 backdrop-blur-md pb-safe">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2A1D15] text-[#D4A857]">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F6EFE6] truncate">
            <span className="font-bold tabular-nums">{totalItems} أصناف</span>
            <span aria-hidden="true" className="text-[#D4A857]/60">·</span>
            <span className="font-display text-sm sm:text-base font-extrabold text-[#D4A857] tabular-nums">
              {totalAmount} ج.م
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#D4A857] px-4 py-2 text-xs sm:text-sm font-bold text-[#160F0B] transition-colors hover:bg-[#E2BA70] active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <span>مراجعة وإرسال الطلب</span>
          <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
