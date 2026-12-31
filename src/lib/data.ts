import type { Category, Restaurant } from "./types";

export const BRAND = {
  name: "مونجي ديزاد",
  latin: "Monji DZ",
  slogan: "ماكلة الدار، تجيلك حتى باب الدار",
} as const;

export const CATEGORIES: Category[] = [
  { id: "all", label: "الكل", emoji: "🍽️" },
  { id: "pizza", label: "بيتزا", emoji: "🍕" },
  { id: "burger", label: "برغر", emoji: "🍔" },
  { id: "sandwich", label: "ساندويتش", emoji: "🥙" },
  { id: "tajine", label: "طاجين و كسكس", emoji: "🍲" },
  { id: "grill", label: "مشوي", emoji: "🍢" },
  { id: "dessert", label: "حلويات", emoji: "🍰" },
  { id: "drink", label: "مشروبات", emoji: "🥤" },
];

export const RESTAURANTS: Restaurant[] = [
  {
    slug: "dar-esh-shawarma",
    name: "دار الشاورما",
    tagline: "شاورما على الفحم و صوص الثوم الأصيل",
    city: "الجزائر العاصمة",
    commune: "حسين داي",
    rating: 4.7,
    reviews: 1284,
    deliveryFee: 200,
    deliveryMinutes: [20, 35],
    minOrder: 600,
    categories: ["sandwich", "burger", "drink"],
    coverEmoji: "🥙",
    accent: "#b45309",
    menu: [
      { id: "chaw-1", name: "شاورما دجاج كبيرة", description: "خبز طازج، دجاج مشوي، صوص ثوم و مخلل", price: 650, category: "sandwich", emoji: "🌯", popular: true },
      { id: "chaw-2", name: "شاورما لحم صغيرة", description: "لحم غنم مفروم، طماطم و بصل", price: 520, category: "sandwich", emoji: "🥙" },
      { id: "chaw-3", name: "برغر دجاج كرسبي", description: "صدر دجاج مقرمش، جبن شيدر و مايونيز", price: 700, category: "burger", emoji: "🍔", popular: true },
      { id: "chaw-4", name: "بطاطا مقلية كبيرة", description: "بطاطا طازجة مع بهارات الدار", price: 250, category: "burger", emoji: "🍟" },
      { id: "chaw-5", name: "عصير ليمون بالنعناع", description: "ليمون طازج و نعناع بارد", price: 300, category: "drink", emoji: "🍹" },
    ],
  },
  {
    slug: "pizza-el-bahdja",
    name: "بيتزا البهجة",
    tagline: "عجين مخمور 24 ساعة و فرن حجري",
    city: "الجزائر العاصمة",
    commune: "بئر مراد رايس",
    rating: 4.5,
    reviews: 932,
    deliveryFee: 250,
    deliveryMinutes: [25, 40],
    minOrder: 800,
    categories: ["pizza", "dessert", "drink"],
    coverEmoji: "🍕",
    accent: "#b91c1c",
    menu: [
      { id: "piz-1", name: "بيتزا مرغريتا", description: "صوص طماطم، موزاريلا و ريحان", price: 900, category: "pizza", emoji: "🍕", popular: true },
      { id: "piz-2", name: "بيتزا 4 أجبان", description: "موزاريلا، شيدر، غرويير و بارميزان", price: 1200, category: "pizza", emoji: "🧀" },
      { id: "piz-3", name: "بيتزا دجاج باربكيو", description: "دجاج مشوي، صوص باربكيو و بصل أحمر", price: 1350, category: "pizza", emoji: "🍕" },
      { id: "piz-4", name: "كالزون شوكولاتة", description: "عجين حلو محشو شوكولاتة و موز", price: 600, category: "dessert", emoji: "🍫" },
      { id: "piz-5", name: "كولا 33 سل", description: "مشروب غازي بارد", price: 150, category: "drink", emoji: "🥤" },
    ],
  },
  {
    slug: "kouskous-el-oum",
    name: "كسكس الأم",
    tagline: "كسكس بالخضر و اللحم على الطريقة التقليدية",
    city: "الجزائر العاصمة",
    commune: "القبة",
    rating: 4.8,
    reviews: 1567,
    deliveryFee: 300,
    deliveryMinutes: [30, 45],
    minOrder: 1000,
    categories: ["tajine", "dessert", "drink"],
    coverEmoji: "🍲",
    accent: "#a16207",
    menu: [
      { id: "ks-1", name: "كسكس لحم غنم", description: "سميد مبخّر، لحم غنم و خضر موسمية", price: 1300, category: "tajine", emoji: "🍲", popular: true },
      { id: "ks-2", name: "كسكس دجاج", description: "دجاج بلدي، حمص و كوسة", price: 1100, category: "tajine", emoji: "🍛" },
      { id: "ks-3", name: "طاجين الزيتون", description: "دجاج، زيتون أخضر و صلصة بيضاء", price: 1250, category: "tajine", emoji: "🥘" },
      { id: "ks-4", name: "بقلاوة باللوز", description: "حلوة تقليدية بالعسل و اللوز", price: 450, category: "dessert", emoji: "🍮", popular: true },
      { id: "ks-5", name: "لبن رايب", description: "لبن بارد منعش", price: 200, category: "drink", emoji: "🥛" },
    ],
  },
  {
    slug: "grill-annasr",
    name: "مشوي النصر",
    tagline: "مشاوي على الفحم، كباب و مرقاز",
    city: "وهران",
    commune: "سيدي الهواري",
    rating: 4.6,
    reviews: 744,
    deliveryFee: 350,
    deliveryMinutes: [30, 50],
    minOrder: 900,
    categories: ["grill", "sandwich", "drink"],
    coverEmoji: "🍢",
    accent: "#7c2d12",
    menu: [
      { id: "gr-1", name: "مشوي مشكل", description: "كباب، مرقاز، دجاج و خضر مشوية", price: 1600, category: "grill", emoji: "🍢", popular: true },
      { id: "gr-2", name: "مرقاز مشوي", description: "مرقاز لحم بقري طازج مع الخردل", price: 950, category: "grill", emoji: "🌭" },
      { id: "gr-3", name: "ساندويتش كباب", description: "خبز ديار، كباب مشوي و صوص حار", price: 700, category: "sandwich", emoji: "🥙" },
      { id: "gr-4", name: "سلطة مشوية", description: "فلفل، طماطم و باذنجان مشوي", price: 400, category: "grill", emoji: "🥗" },
      { id: "gr-5", name: "شاي بالنعناع", description: "شاي مغربي بالنعناع", price: 150, category: "drink", emoji: "🍵" },
    ],
  },
  {
    slug: "sweet-corner",
    name: "ركن الحلويات",
    tagline: "حلويات شرقية و غربية طازجة كل يوم",
    city: "الجزائر العاصمة",
    commune: "الحراش",
    rating: 4.4,
    reviews: 528,
    deliveryFee: 180,
    deliveryMinutes: [20, 30],
    minOrder: 500,
    categories: ["dessert", "drink"],
    coverEmoji: "🧁",
    accent: "#9d174d",
    menu: [
      { id: "sw-1", name: "تشيز كيك فراولة", description: "قطعة كبيرة مع كوليه فراولة", price: 600, category: "dessert", emoji: "🍰", popular: true },
      { id: "sw-2", name: "كرواصون بالشوكولاتة", description: "معجنات فرنسية بالزبدة", price: 200, category: "dessert", emoji: "🥐" },
      { id: "sw-3", name: "كريم بروليه", description: "حلوى فرنسية بطبقة كراميل", price: 500, category: "dessert", emoji: "🍮" },
      { id: "sw-4", name: "قهوة كابوتشينو", description: "قهوة إيطالية مع رغوة الحليب", price: 350, category: "drink", emoji: "☕" },
      { id: "sw-5", name: "فراولة بالشوكولاتة", description: "فراولة طازجة مغطاة بالشوكولاتة", price: 450, category: "dessert", emoji: "🍓" },
    ],
  },
  {
    slug: "burger-house",
    name: "برغر هاوس",
    tagline: "برغر لحم أنغوس مشوي على الجمر",
    city: "قسنطينة",
    commune: "وسط المدينة",
    rating: 4.3,
    reviews: 611,
    deliveryFee: 250,
    deliveryMinutes: [25, 40],
    minOrder: 700,
    categories: ["burger", "pizza", "drink"],
    coverEmoji: "🍔",
    accent: "#1e3a8a",
    menu: [
      { id: "br-1", name: "دبل برغر أنغوس", description: "قطعتا لحم أنغوس، جبن شيدر و صوص هاوس", price: 1100, category: "burger", emoji: "🍔", popular: true },
      { id: "br-2", name: "برغر مشروم", description: "لحم بقري، مشروم سوتيه و جبن سويسري", price: 950, category: "burger", emoji: "🍔" },
      { id: "br-3", name: "برغر دجاج مقرمش", description: "دجاج مقرمش، خس، طماطم و مايونيز ثوم", price: 850, category: "burger", emoji: "🐔" },
      { id: "br-4", name: "أجنحة دجاج حارة", description: "10 قطع أجنحة بصوص بافالو", price: 750, category: "burger", emoji: "🍗" },
      { id: "br-5", name: "ميلك شيك فانيليا", description: "حليب، آيس كريم فانيليا و كريمة", price: 400, category: "drink", emoji: "🥤" },
    ],
  },
];

export function getRestaurant(slug: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.slug === slug);
}

export function findDish(dishId: string) {
  for (const restaurant of RESTAURANTS) {
    const dish = restaurant.menu.find((d) => d.id === dishId);
    if (dish) return { dish, restaurant };
  }
  return undefined;
}

export const CITIES = [
  "الجزائر العاصمة",
  "وهران",
  "قسنطينة",
  "عنابة",
  "سطيف",
  "تلمسان",
] as const;
