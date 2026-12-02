import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { buildWhatsAppUrl, CartEntry, OrderDetails, OrderType } from '../utils/whatsapp';

interface OrderFormContentProps {
  cart: CartEntry[];
  totalAmount: number;
  totalItems: number;
  orderDetails: OrderDetails;
  onUpdateDetails: (patch: Partial<OrderDetails>) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  idPrefix?: string;
}

export const OrderFormContent: React.FC<OrderFormContentProps> = ({
  cart,
  totalAmount,
  totalItems,
  orderDetails,
  onUpdateDetails,
  onIncrement,
  onDecrement,
  onRemoveItem,
  onClearCart,
  idPrefix = 'inline',
}) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isMenuOrderWithoutItems =
    orderDetails.orderType === 'طلب من المنيو' && cart.length === 0;
  const isFormValid =
    orderDetails.customerName.trim().length > 0 &&
    orderDetails.phoneNumber.trim().length > 0 &&
    !isMenuOrderWithoutItems;

  const whatsappUrl = buildWhatsAppUrl(cart, orderDetails);

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!orderDetails.customerName.trim()) {
      e.preventDefault();
      setErrorMessage('يرجى إدخال الاسم بالكامل قبل إرسال الطلب.');
      return;
    }
    if (!orderDetails.phoneNumber.trim()) {
      e.preventDefault();
      setErrorMessage('يرجى إدخال رقم الهاتف للتواصل.');
      return;
    }
    if (isMenuOrderWithoutItems) {
      e.preventDefault();
      setErrorMessage('يرجى إضافة مشروب واحد على الأقل من المنيو، أو اختيار «حجز طاولة».');
      return;
    }
    setErrorMessage(null);
  };

  const orderTypes: OrderType[] = ['طلب من المنيو', 'حجز طاولة'];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Cart Items Summary */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#1E140E]/10 bg-white p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-4 border-b border-[#1E140E]/10 pb-4">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-5 w-5 text-[#9A6E21]" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-[#1E140E]">
                سلة الطلبات
              </h3>
              <span className="text-xs font-semibold text-[#6B584A] tabular-nums">
                ({totalItems} أصناف)
              </span>
            </div>

            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#8B3A2B] transition-colors hover:bg-[#FDF2F0]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>إفراغ السلة</span>
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-base font-bold text-[#1E140E]">
                السلة فارغة حالياً
              </p>
              <p className="mt-1.5 text-sm text-[#6B584A]">
                اضغط على زر (+) بجانب أي مشروب في المنيو لإضافته، أو اختر «حجز طاولة» لحجز مكانك مباشرة.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#1E140E]/10">
              {cart.map(({ item, quantity }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm sm:text-base font-bold text-[#1E140E]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B584A] tabular-nums">
                      {item.price} ج.م × {quantity} ={' '}
                      <span className="font-bold text-[#9A6E21]">
                        {item.price * quantity} ج.م
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      aria-label={`إنقاص ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E140E]/15 bg-[#FBF8F3] text-[#1E140E] hover:bg-[#EAE0D1]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[22px] text-center text-sm font-bold text-[#1E140E] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item)}
                      aria-label={`زيادة ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E140E] text-[#F6EFE6] hover:bg-[#2A1D15]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`حذف ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#6B584A] hover:bg-[#FDF2F0] hover:text-[#8B3A2B]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Subtotal Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#1E140E]/10 pt-4">
          <span className="text-sm font-semibold text-[#4E3B2E]">الإجمالي التقديري</span>
          <span className="font-display text-xl font-extrabold text-[#1E140E] tabular-nums">
            {totalAmount} ج.م
          </span>
        </div>
      </div>

      {/* Customer Details & WhatsApp Form */}
      <div className="lg:col-span-6 rounded-2xl border border-[#1E140E]/10 bg-white p-5 sm:p-6">
        <h3 className="font-display text-lg font-extrabold text-[#1E140E]">
          بيانات الطلب أو الحجز
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#6B584A]">
          أدخل بياناتك ليتم تجهيز رسالتك وإرسالها مباشرة إلى فريق كافيهوليك.
        </p>

        <div className="mt-5 space-y-4">
          {/* Order Type Segmented Control */}
          <div>
            <span className="block text-xs font-semibold text-[#4E3B2E] mb-2">
              نوع الطلب
            </span>
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F5EFE6] p-1">
              {orderTypes.map((type) => {
                const isSelected = orderDetails.orderType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      onUpdateDetails({ orderType: type });
                      setErrorMessage(null);
                    }}
                    className={`min-h-[44px] rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#1E140E] text-[#F6EFE6] shadow-sm'
                        : 'text-[#4E3B2E] hover:text-[#1E140E]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Customer Name */}
          <div>
            <label
              htmlFor={`${idPrefix}-customer-name`}
              className="block text-xs font-semibold text-[#4E3B2E] mb-1.5"
            >
              الاسم <span className="text-[#8B3A2B]">*</span>
            </label>
            <input
              id={`${idPrefix}-customer-name`}
              type="text"
              required
              value={orderDetails.customerName}
              onChange={(e) => {
                onUpdateDetails({ customerName: e.target.value });
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="مثال: أحمد محمد"
              className="h-11 w-full rounded-xl border border-[#1E140E]/15 bg-[#FBF8F3] px-3.5 text-sm text-[#1E140E] placeholder:text-[#8A7666] focus:border-[#B38534] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor={`${idPrefix}-phone-number`}
              className="block text-xs font-semibold text-[#4E3B2E] mb-1.5"
            >
              رقم الهاتف <span className="text-[#8B3A2B]">*</span>
            </label>
            <input
              id={`${idPrefix}-phone-number`}
              type="tel"
              dir="ltr"
              required
              value={orderDetails.phoneNumber}
              onChange={(e) => {
                onUpdateDetails({ phoneNumber: e.target.value });
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="010xxxxxxxx"
              className="h-11 w-full rounded-xl border border-[#1E140E]/15 bg-[#FBF8F3] px-3.5 text-right text-sm text-[#1E140E] placeholder:text-[#8A7666] tabular-nums focus:border-[#B38534] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
            />
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor={`${idPrefix}-notes`}
              className="block text-xs font-semibold text-[#4E3B2E] mb-1.5"
            >
              ملاحظات (اختياري)
            </label>
            <textarea
              id={`${idPrefix}-notes`}
              rows={2}
              value={orderDetails.notes}
              onChange={(e) => onUpdateDetails({ notes: e.target.value })}
              placeholder={
                orderDetails.orderType === 'حجز طاولة'
                  ? 'عدد الأفراد، وقت الوصول المفضل، أو طلبات خاصة...'
                  : 'درجة السكر، نوع الحليب، أو أي تفاصيل إضافية...'
              }
              className="w-full rounded-xl border border-[#1E140E]/15 bg-[#FBF8F3] p-3 text-sm text-[#1E140E] placeholder:text-[#8A7666] focus:border-[#B38534] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A857]/30"
            />
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-[#8B3A2B]/30 bg-[#FDF2F0] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#8B3A2B]"
            >
              {errorMessage}
            </p>
          )}

          {/* Green WhatsApp CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className={`flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm sm:text-base font-bold text-white shadow-md transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 ${
              isFormValid
                ? 'bg-[#16A34A] hover:bg-[#15803D]'
                : 'bg-[#16A34A]/90 hover:bg-[#16A34A]'
            }`}
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>إرسال الطلب عبر واتساب</span>
          </a>
        </div>
      </div>
    </div>
  );
};
