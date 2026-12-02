import React from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export const Footer: React.FC<{ hasFloatingCart: boolean }> = ({ hasFloatingCart }) => {
  return (
    <footer
      id="location"
      className={`border-t border-[#D4A857]/15 bg-[#160F0B] text-[#F6EFE6] ${
        hasFloatingCart ? 'pb-24 sm:pb-24' : 'pb-10'
      } pt-12 sm:pt-16`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          {/* Brand & Address */}
          <div className="md:col-span-7 space-y-3">
            <h2 className="font-display text-2xl font-extrabold text-[#F6EFE6]">
              {CAFE_INFO.brandName}
            </h2>
            <p className="text-sm text-[#D5C6B3] max-w-lg leading-relaxed">
              {CAFE_INFO.tagline}
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-[#F6EFE6]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A857]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{CAFE_INFO.addressAr}</p>
                  <p className="text-xs text-[#C9BAAB] mt-0.5" dir="ltr">
                    {CAFE_INFO.addressEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A857]" aria-hidden="true" />
                <a
                  href={`tel:+2${CAFE_INFO.phoneDisplay}`}
                  dir="ltr"
                  className="font-semibold text-[#F6EFE6] tabular-nums transition-colors hover:text-[#D4A857]"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Location CTA */}
          <div className="md:col-span-5 flex flex-col md:items-end justify-center gap-3">
            <a
              href={CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-[#D4A857] bg-[#241812] px-6 py-3 text-sm sm:text-base font-bold text-[#F6EFE6] transition-colors duration-150 hover:bg-[#D4A857] hover:text-[#160F0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] whitespace-nowrap"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>افتح اللوكيشن على خرائط جوجل</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D4A857]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C9BAAB]">
          <p>© {new Date().getFullYear()} {CAFE_INFO.brandName}. جميع الحقوق محفوظة.</p>
          <p>التجمع الخامس · القاهرة الجديدة</p>
        </div>
      </div>
    </footer>
  );
};
