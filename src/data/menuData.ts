export type MenuCategoryId = 'coffee' | 'tea' | 'juices';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategoryId;
  featured?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export const CAFE_INFO = {
  brandName: 'CafeHolic - كافيهوليك',
  shortBrand: 'CafeHolic',
  tagline: 'تجربة القهوة المختصة والمشروبات الطازجة في التجمع الخامس',
  addressAr: 'مول جاردينيا، التجمع الخامس، القاهرة الجديدة',
  addressEn: 'Gardenia Mall, 5th Compound, New Cairo, Egypt',
  phoneDisplay: '01001777946',
  whatsappNumber: '201001777946',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gardenia+Mall+5th+Settlement+New+Cairo+Egypt',
  heroImage: '/src/assets/images/hero_specialty_latte_1796225853953.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee',
    title: 'القهوة والمشروبات الساخنة',
    subtitle: 'Coffee & Hot Drinks',
    image: '/src/assets/images/category_coffee_hot_1796225856206.jpg',
    imageAlt: 'إسبريسو وكابتشينو محضر بعناية على سطح خشبي دافئ في كافيهوليك',
  },
  {
    id: 'tea',
    title: 'الشاي والأعشاب',
    subtitle: 'Tea & Herbal',
    image: '/src/assets/images/category_tea_herbal_1796225854840.jpg',
    imageAlt: 'شاي كرك وأعشاب طبيعية دافئة مع الهيل والبابونج',
  },
  {
    id: 'juices',
    title: 'العصائر الطازجة',
    subtitle: 'Fresh Juices',
    image: '/src/assets/images/category_fresh_avocado_1796225855406.jpg',
    imageAlt: 'عصير أفوكادو طازج كريمي مزين بالمكسرات والعسل',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // القهوة والمشروبات الساخنة (26 items)
  { id: 'holic-signature-latte', name: 'هوليك لاتيه سيجنتشر', price: 90, category: 'coffee', featured: true },
  { id: 'latte', name: 'لاتيه', price: 75, category: 'coffee' },
  { id: 'flat-white', name: 'فلات وايت', price: 75, category: 'coffee' },
  { id: 'cortado', name: 'كورتادو', price: 75, category: 'coffee' },
  { id: 'cappuccino', name: 'كابتشينو', price: 80, category: 'coffee' },
  { id: 'mocha', name: 'موكا', price: 80, category: 'coffee' },
  { id: 'american-coffee', name: 'أمريكان كوفي', price: 75, category: 'coffee' },
  { id: 'espresso-single', name: 'اسبرسو سنجل', price: 60, category: 'coffee' },
  { id: 'espresso-double', name: 'اسبرسو دوبل', price: 75, category: 'coffee' },
  { id: 'macchiato-single', name: 'ميكاتو سنجل', price: 70, category: 'coffee' },
  { id: 'macchiato-double', name: 'ميكاتو دبل', price: 80, category: 'coffee' },
  { id: 'con-panna', name: 'كومبانا', price: 75, category: 'coffee' },
  { id: 'nutella-coffee', name: 'قهوة نوتيلا', price: 70, category: 'coffee' },
  { id: 'french-coffee', name: 'قهوة فرنسي', price: 65, category: 'coffee' },
  { id: 'hazelnut-coffee', name: 'قهوة بندق', price: 65, category: 'coffee' },
  { id: 'turkish-coffee-single', name: 'قهوة تركي سنجل', price: 50, category: 'coffee' },
  { id: 'turkish-coffee-double', name: 'قهوة تركي دبل', price: 65, category: 'coffee' },
  { id: 'nescafe', name: 'نسكافيه', price: 65, category: 'coffee' },
  { id: 'hot-chocolate', name: 'هوت شوكليت', price: 75, category: 'coffee' },
  { id: 'hot-lotus', name: 'هوت لوتس', price: 85, category: 'coffee' },
  { id: 'hot-oreo', name: 'هوت اوريو', price: 85, category: 'coffee' },
  { id: 'hot-havana', name: 'هوت هافانا', price: 80, category: 'coffee' },
  { id: 'hot-cider', name: 'هوت سيدر', price: 75, category: 'coffee' },
  { id: 'sahlab', name: 'سحلب', price: 75, category: 'coffee' },
  { id: 'sahlab-nuts', name: 'سحلب مكسرات', price: 90, category: 'coffee' },
  { id: 'sahlab-fruits', name: 'سحلب فواكه', price: 100, category: 'coffee', featured: true },

  // الشاي والأعشاب (7 items)
  { id: 'tea', name: 'شاي', price: 35, category: 'tea' },
  { id: 'flavored-tea', name: 'شاي نكهات', price: 45, category: 'tea' },
  { id: 'earl-grey-tea', name: 'شاي ايرل جراي', price: 45, category: 'tea' },
  { id: 'karak-tea', name: 'شاي كرك', price: 65, category: 'tea', featured: true },
  { id: 'green-tea', name: 'شاي أخضر', price: 40, category: 'tea' },
  { id: 'herbs', name: 'أعشاب', price: 40, category: 'tea' },
  { id: 'herbal-mix', name: 'ميكس أعشاب', price: 75, category: 'tea' },

  // العصائر الطازجة (1 item)
  { id: 'avocado-juice', name: 'عصير أفوكادو', price: 80, category: 'juices', featured: true },
];
