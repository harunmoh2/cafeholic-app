import React, { useState } from 'react';
import { ArrowDown, Coffee, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreMenu, onBookTable }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D4A857]/15 bg-[#160F0B] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Right Column (RTL): Editorial Typography & Primary CTA */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#D4A857]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>التجمع الخامس</span>
              <span aria-hidden="true" className="text-[#D4A857]/50">·</span>
              <span>مول جاردينيا</span>
              <span aria-hidden="true" className="text-[#D4A857]/50">·</span>
              <span>قهوة مختصة</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.2] tracking-tight text-[#F6EFE6] sm:text-4xl lg:text-5xl">
              {CAFE_INFO.brandName}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D5C6B3] sm:text-lg">
              {CAFE_INFO.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#D4A857] px-7 py-3 text-base font-bold text-[#160F0B] shadow-lg shadow-black/25 transition-all duration-150 hover:bg-[#E2BA70] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6EFE6] whitespace-nowrap shrink-0"
              >
                <span>تصفح المنيو</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBookTable}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#D4A857]/35 bg-[#241812] px-6 py-3 text-sm sm:text-base font-semibold text-[#F6EFE6] transition-colors duration-150 hover:border-[#D4A857] hover:bg-[#2A1D15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] whitespace-nowrap shrink-0"
              >
                حجز طاولة
              </button>
            </div>
          </div>

          {/* Left Column (RTL): Featured Specialty Coffee Imagery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[360px] w-full overflow-hidden rounded-2xl border border-[#D4A857]/20 bg-[#241812]">
              {!imgError ? (
                <>
                  <img
                    src={CAFE_INFO.heroImage}
                    alt="لاتيه سيجنتشر مختص في كوب حجري داكن داخل كافيهوليك التجمع الخامس"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160F0B]/70 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2A1D15] via-[#1E140E] to-[#160F0B] p-8 text-center">
                  <Coffee className="h-12 w-12 text-[#D4A857]" aria-hidden="true" />
                  <span className="mt-3 font-display text-lg font-bold text-[#F6EFE6]">
                    {CAFE_INFO.brandName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
