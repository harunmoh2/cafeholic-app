import { CAFE_INFO, MenuItem } from '../data/menuData';

export type OrderType = 'طلب من المنيو' | 'حجز طاولة';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  phoneNumber: string;
  orderType: OrderType;
  notes: string;
}

export function buildWhatsAppUrl(cart: CartEntry[], details: OrderDetails): string {
  const totalAmount = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const lines: string[] = [
    details.orderType === 'حجز طاولة'
      ? '*طلب حجز طاولة — كافيهوليك CafeHolic*'
      : '*طلب جديد — كافيهوليك CafeHolic*',
    '--------------------------------',
    `نوع الطلب: ${details.orderType}`,
    `الاسم: ${details.customerName.trim()}`,
    `رقم الهاتف: ${details.phoneNumber.trim()}`,
  ];

  if (cart.length > 0) {
    lines.push('');
    lines.push(`*المشروبات المختارة (${totalCount}):*`);
    cart.forEach(({ item, quantity }) => {
      const subtotal = item.price * quantity;
      lines.push(`• ${item.name} × ${quantity} = ${subtotal} ج.م`);
    });
    lines.push('');
    lines.push(`*الإجمالي: ${totalAmount} ج.م*`);
  } else if (details.orderType === 'حجز طاولة') {
    lines.push('المشروبات: سيتم الاختيار عند الوصول');
  }

  if (details.notes.trim()) {
    lines.push('');
    lines.push(`ملاحظات: ${details.notes.trim()}`);
  }

  lines.push('--------------------------------');
  lines.push('العنوان: مول جاردينيا، التجمع الخامس');

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodedMessage}`;
}
