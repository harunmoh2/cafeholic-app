import React, { useMemo, useState } from 'react';
import { Coffee, Minus, Plus, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../data/menuData';

interface MenuSectionProps {
  quantities: Record<string, number>;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
}

type CategoryFilter = 'all' | MenuCategoryId;

export const MenuSection: React.FC<MenuSectionProps> = ({
  quantities,
  onIncrement,
  onDecrement,
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    const categoriesToShow =
      activeCategory === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return categoriesToShow
      .map((cat) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.category !== cat.id) return false;
          if (!normalizedQuery) return true;
          return item.name.toLowerCase().includes(normalizedQuery);
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeCategory, normalizedQuery]);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#FBF8F3] py-12 sm:py-16 text-[#1E140E]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading & Search */}
        <div className="flex flex-col gap-5 border-b border-[#1E140E]/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#9A6E21]">
              محضرة طازجة عند الطلب
            </p>
            <h2
              id="menu-heading"
              className="mt-1 font-display text-2xl font-extrabold text-[#1E140E] sm:text-3xl"
            >
              قائمة المشروبات
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="menu-search" className="sr-only">
              ابحث في المنيو
            </label>
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B584A]"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مشروبك المفضل..."
              className="h-11 w-full rounded-xl border border-[#1E140E]/15 bg-white pr-10 pl-10 text-sm text-[#1E140E] placeholder:text-[#8A7666] transition-colors focus:border-[#B38534] focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B584A] hover:bg-[#F5EFE6] hover:text-[#1E140E]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="فئات المنيو"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B38534] ${
              activeCategory === 'all'
                ? 'bg-[#1E140E] text-[#F6EFE6] shadow-sm'
                : 'bg-[#EFE7DC] text-[#4E3B2E] hover:bg-[#E5DACB] hover:text-[#1E140E]'
            }`}
          >
            الكل ({MENU_ITEMS.length})
          </button>

          {MENU_CATEGORIES.map((category) => {
            const count = MENU_ITEMS.filter((i) => i.category === category.id).length;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B38534] ${
                  isSelected
                    ? 'bg-[#1E140E] text-[#F6EFE6] shadow-sm'
                    : 'bg-[#EFE7DC] text-[#4E3B2E] hover:bg-[#E5DACB] hover:text-[#1E140E]'
                }`}
              >
                {category.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Menu Categories & Cards */}
        {visibleCategories.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#1E140E]/10 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#1E140E]">
              لم يتم العثور على مشروبات مطابقة
            </p>
            <p className="mt-1 text-sm text-[#6B584A]">
              جرّب البحث بكلمة أخرى أو عرض جميع الفئات.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 min-h-[44px] rounded-xl bg-[#1E140E] px-5 py-2 text-sm font-semibold text-[#F6EFE6] hover:bg-[#2A1D15]"
            >
              عرض كل المنيو
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-12">
            {visibleCategories.map(({ category, items }) => (
              <div key={category.id} className="space-y-5">
                {/* Category Header with 4:3 Editorial Spotlight */}
                <div className="flex flex-col gap-4 rounded-2xl border border-[#1E140E]/10 bg-[#F5EFE6] p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#2A1D15] sm:w-44">
                    {!failedImages[category.id] ? (
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [category.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2A1D15] to-[#160F0B]">
                        <Coffee className="h-8 w-8 text-[#D4A857]" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-extrabold text-[#1E140E] sm:text-2xl">
                      {category.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-xs sm:text-sm text-[#6B584A]">
                      <span>{category.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{items.length} أصناف</span>
                    </div>
                  </div>
                </div>

                {/* Uniform Item Cards Grid */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => {
                    const qty = quantities[item.id] || 0;
                    return (
                      <article
                        key={item.id}
                        className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition-all duration-150 hover:-translate-y-0.5 ${
                          qty > 0
                            ? 'border-[#B38534] bg-white shadow-sm'
                            : 'border-[#1E140E]/10 bg-white hover:border-[#B38534]/50 hover:shadow-sm'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="truncate font-display text-base font-bold text-[#1E140E]">
                              {item.name}
                            </h4>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-[#6B584A]">
                            <span>{category.title}</span>
                            {item.featured && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[#9A6E21]">اختيار الشيف</span>
                              </>
                            )}
                          </div>
                          <p className="mt-2 font-display text-base font-extrabold text-[#9A6E21] tabular-nums">
                            {item.price} ج.م
                          </p>
                        </div>

                        {/* Interactive Add / Quantity Controls */}
                        <div className="shrink-0">
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onIncrement(item)}
                              aria-label={`إضافة ${item.name} إلى السلة`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E140E] text-[#F6EFE6] transition-colors duration-150 hover:bg-[#D4A857] hover:text-[#160F0B] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B38534]"
                            >
                              <Plus className="h-5 w-5" aria-hidden="true" />
                            </button>
                          ) : (
                            <div
                              className="flex items-center gap-1 rounded-xl border border-[#B38534]/40 bg-[#F5EFE6] p-1"
                              aria-label={`الكمية المختارة من ${item.name}: ${qty}`}
                            >
                              <button
                                type="button"
                                onClick={() => onDecrement(item.id)}
                                aria-label={`إنقاص كمية ${item.name}`}
                                className="inline-flex h-9 w-9 min-h-[36px] min-w-[36px] items-center justify-center rounded-lg bg-white text-[#1E140E] transition-colors hover:bg-[#EAE0D1] active:scale-95"
                              >
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <span className="min-w-[24px] text-center text-sm font-extrabold text-[#1E140E] tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onIncrement(item)}
                                aria-label={`زيادة كمية ${item.name}`}
                                className="inline-flex h-9 w-9 min-h-[36px] min-w-[36px] items-center justify-center rounded-lg bg-[#1E140E] text-[#F6EFE6] transition-colors hover:bg-[#2A1D15] active:scale-95"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
