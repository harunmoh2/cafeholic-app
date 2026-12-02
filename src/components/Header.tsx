import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  totalItems: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ totalItems, onOpenCart }) => {
  return (
    <header className="sticky top-0 z-30 h-14 sm:h-16 border-b border-[#D4A857]/15 bg-[#160F0B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#F6EFE6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] rounded-md"
        >
          {CAFE_INFO.brandName}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D5C6B3]"
        >
          <a
            href="#menu"
            className="py-1 transition-colors duration-150 hover:text-[#D4A857] whitespace-nowrap shrink-0"
          >
            المنيو
          </a>
          <a
            href="#order"
            className="py-1 transition-colors duration-150 hover:text-[#D4A857] whitespace-nowrap shrink-0"
          >
            الطلب والحجز
          </a>
          <a
            href="#location"
            className="py-1 transition-colors duration-150 hover:text-[#D4A857] whitespace-nowrap shrink-0"
          >
            الموقع
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <PWAInstallButton />
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`عرض السلة (${totalItems} مشروبات)`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D4A857] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#160F0B] transition-colors duration-150 hover:bg-[#E2BA70] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6EFE6] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>السلة</span>
            {totalItems > 0 && (
              <span className="tabular-nums font-extrabold">({totalItems})</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
