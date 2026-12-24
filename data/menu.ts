export interface MenuSize {
  label: string;
  price: string;
}

export interface MenuItem {
  name: string;
  price: string;
  img: string;
  desc: string;
  category?: string;
  badge?: string | null;
  rating?: string;
  sizes?: MenuSize[];
}

export interface MenuSection {
  category: string;
  items: MenuItem[];
}

export const RESTAURANT_INFO = {
  name: "Grilloo",
  tagline: "Flame-Grilled Fast Food & Shawarma House",
  address: "P-562/A Opposite Govt. Nusrat Fateh Ali Khan Hospital, Faisalabad",
  shortAddress: "Opposite Govt. Nusrat Fateh Ali Khan Hospital, Faisalabad",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Nusrat+Fateh+Ali+Khan+Hospital+Faisalabad",
  primaryPhone: "03213667355",
  primaryPhoneDisplay: "0321 366 7355",
  whatsappNumber: "923213667355",
  secondaryPhones: [
    { label: "0329 003 9757", href: "tel:03290039757" },
    { label: "0312 717 2184", href: "tel:03127172184" },
  ],
  email: "ushna2922@gmail.com",
  hours: "5:00 PM – 1:00 AM",
  hoursLabel: "Open Daily · 5:00 PM – 1:00 AM",
  deliveryTime: "30–40 min",
  freeDeliveryThreshold: 1000,
  deliveryFee: 150,
} as const;

export function parsePrice(price: string | number): number {
  if (typeof price === "number") return Number.isFinite(price) ? price : 0;
  const cleaned = price.replace(/,/g, "").trim();
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatPrice(price: string | number): string {
  const num = parsePrice(price);
  return `Rs ${num.toLocaleString("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export const menuData: MenuSection[] = [
  {
    category: "BURGERS",
    items: [
      {
        name: "Zinger Burger",
        price: "380",
        img: "/images/hero-burger.jpg",
        badge: "Best Seller",
        desc: "Crispy buttermilk chicken fillet, cheddar melt, crisp lettuce, and smoky house sauce on a toasted brioche bun.",
      },
      {
        name: "Chapli Kabab Burger",
        price: "300",
        img: "/images/hero-burger.jpg",
        badge: "Local Favorite",
        desc: "Spiced griddle-seared chapli patty with charred onions, fresh tomato, and cooling mint garlic mayo.",
      },
      {
        name: "Chicken Masala Burger",
        price: "220",
        img: "/images/hero-burger.jpg",
        desc: "Tender masala-rubbed chicken patty, crunchy slaw, pickles, and signature pepper sauce.",
      },
      {
        name: "Patty Burger",
        price: "270",
        img: "/images/hero-burger.jpg",
        desc: "Golden seasoned chicken patty layered with fresh greens and creamy garlic dressing.",
      },
    ],
  },
  {
    category: "PIZZA",
    items: [
      {
        name: "Kabab Crust Pizza",
        price: "950",
        img: "/images/hero-pizza.jpg",
        badge: "Signature",
        sizes: [
          { label: "Small", price: "600" },
          { label: "Medium", price: "950" },
          { label: "Large", price: "1400" },
        ],
        desc: "Hand-tossed crust stuffed with spiced seekh kabab, bubbling mozzarella, roasted peppers, and olives.",
      },
      {
        name: "Chicken Supreme Pizza",
        price: "950",
        img: "/images/hero-pizza.jpg",
        badge: "3 Sizes",
        sizes: [
          { label: "Small", price: "600" },
          { label: "Medium", price: "950" },
          { label: "Large", price: "1400" },
        ],
        desc: "Oven-fired dough loaded with marinated chicken tikka, sweet corn, onions, bell peppers, and house marinara.",
      },
    ],
  },
  {
    category: "SHAWARMA & PARATHAS",
    items: [
      {
        name: "Chicken Shawarma",
        price: "200",
        img: "/shwarama.webp",
        badge: "Classic",
        desc: "Char-grilled spiced chicken tucked into warm pita with crunchy pickles, fresh veggies, and garlic tahini sauce.",
      },
      {
        name: "Chicken Platter",
        price: "450",
        img: "/shwarama.webp",
        badge: "Sharing",
        desc: "Generous serving of shaved shawarma chicken, warm flatbread strips, pickled jalapeños, and dual house dips.",
      },
      {
        name: "Chicken Paratha",
        price: "300",
        img: "/shwarama.webp",
        desc: "Flaky, crisp whole-wheat paratha rolled with smoky chicken chunks, onions, and zesty green chutney.",
      },
      {
        name: "Kabab Paratha",
        price: "300",
        img: "/shwarama.webp",
        desc: "Charred seekh kabab wrapped in buttery layered paratha with mint raita and pickled red onion.",
      },
    ],
  },
  {
    category: "WINGS",
    items: [
      {
        name: "Hot Wings",
        price: "300",
        img: "/images/wings.jpg",
        badge: "Spicy",
        sizes: [
          { label: "6 Pcs", price: "300" },
          { label: "12 Pcs", price: "560" },
        ],
        desc: "Crispy wings tossed in our fiery cayenne honey glaze, served with chilled garlic herb dip.",
      },
      {
        name: "Oven Baked Wings",
        price: "400",
        img: "/images/wings.jpg",
        sizes: [
          { label: "6 Pcs", price: "400" },
          { label: "12 Pcs", price: "750" },
        ],
        desc: "Slow-roasted herb and black pepper wings finished in the stone oven for smoky tenderness.",
      },
      {
        name: "Nuggets (5 Pcs)",
        price: "250",
        img: "/images/wings.jpg",
        desc: "Golden crunch whole-breast chicken nuggets served hot with tangy chili garlic dip.",
      },
    ],
  },
  {
    category: "FRIES",
    items: [
      {
        name: "Loaded Chicken Fries",
        price: "800",
        img: "/images/fries.jpg",
        badge: "Most Wanted",
        desc: "Skin-on fries buried under melted cheddar, grilled chicken chunks, jalapeños, and creamy garlic drizzle.",
      },
      {
        name: "Loaded Cheese Fries",
        price: "500",
        img: "/images/fries.jpg",
        desc: "Crisp golden fries drenched in warm house cheddar sauce and topped with herbs and chili flakes.",
      },
      {
        name: "Mayo Fries",
        price: "380",
        img: "/images/fries.jpg",
        desc: "Fresh-cut salted fries crowned with velvety roasted garlic mayo and light paprika dusting.",
      },
      {
        name: "Regular Fries",
        price: "270",
        img: "/images/fries.jpg",
        desc: "Double-fried crispy potato strips seasoned with sea salt and mild masala spice.",
      },
    ],
  },
  {
    category: "PASTA",
    items: [
      {
        name: "Crunchy Pasta",
        price: "600",
        img: "/images/pasta.jpg",
        badge: "Chef's Pick",
        sizes: [
          { label: "Regular", price: "600" },
          { label: "Large", price: "950" },
        ],
        desc: "Rich garlic cream penne topped with crispy fried chicken strips, shaved parmesan, and crushed chili.",
      },
      {
        name: "Regular Pasta",
        price: "500",
        img: "/images/pasta.jpg",
        sizes: [
          { label: "Regular", price: "500" },
          { label: "Large", price: "820" },
        ],
        desc: "Silky white sauce penne tossed with seasoned grilled chicken, oregano, and melted mozzarella.",
      },
    ],
  },
  {
    category: "SANDWICHES",
    items: [
      {
        name: "Cheese Sandwich",
        price: "600",
        img: "/images/sandwich.jpg",
        sizes: [
          { label: "Single", price: "350" },
          { label: "Full Club", price: "600" },
        ],
        desc: "Triple-decker toasted club layered with grilled chicken, melted cheddar, crisp lettuce, and ripe tomato.",
      },
      {
        name: "Regular Sandwich",
        price: "500",
        img: "/images/sandwich.jpg",
        sizes: [
          { label: "Single", price: "300" },
          { label: "Full Club", price: "500" },
        ],
        desc: "Classic golden toasted sandwich packed with shredded spiced chicken, slaw, and house mayo.",
      },
    ],
  },
  {
    category: "SPRING ROLLS",
    items: [
      {
        name: "Spring Rolls",
        price: "600",
        img: "/images/sandwich.jpg",
        sizes: [
          { label: "Half (4 Pcs)", price: "350" },
          { label: "Full (8 Pcs)", price: "600" },
        ],
        desc: "Crispy golden pastry rolls filled with spiced chicken, cabbage, and bell peppers with sweet chili dip.",
      },
    ],
  },
  {
    category: "SAUCE",
    items: [
      {
        name: "Chili Sauce",
        price: "50",
        img: "/images/wings.jpg",
        desc: "House-blended fiery red chili and roasted garlic dipping cup.",
      },
    ],
  },
];

export const bestSellers: MenuItem[] = [
  {
    name: "Zinger Burger",
    category: "BURGERS",
    badge: "Chef's Choice",
    img: "/images/hero-burger.jpg",
    price: "380",
    rating: "4.9",
    desc: "Crispy chicken fillet, cheddar melt, crisp lettuce, and smoky house sauce.",
  },
  {
    name: "Loaded Chicken Fries",
    category: "FRIES",
    badge: "Most Wanted",
    img: "/images/fries.jpg",
    price: "800",
    rating: "4.9",
    desc: "Golden fries with melted cheese, grilled chicken, jalapeños, and garlic mayo.",
  },
  {
    name: "Chicken Platter",
    category: "SHAWARMA & PARATHAS",
    badge: "Popular",
    img: "/shwarama.webp",
    price: "450",
    rating: "4.8",
    desc: "Grilled shawarma chicken, warm pita strips, pickles, and signature dips.",
  },
  {
    name: "Kabab Crust Pizza",
    category: "PIZZA",
    badge: "3 Sizes",
    img: "/images/hero-pizza.jpg",
    price: "950",
    rating: "4.9",
    sizes: [
      { label: "Small", price: "600" },
      { label: "Medium", price: "950" },
      { label: "Large", price: "1400" },
    ],
    desc: "Hand-tossed seekh kabab stuffed crust with mozzarella and roasted peppers.",
  },
];