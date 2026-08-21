/** Homepage v5 — Colora Home Shop layout (screenshot match). KERA-original. */

export const v5Nav = [
  { href: "/v5", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "Pages" },
  { href: "/story", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const v5HeroSlides = [
  {
    id: "01",
    titleLine1: "Life",
    titleLine2: "Kerala",
    body: "Authentic frozen foods for European tables—crafted with care for home kitchens and hospitality partners.",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2000&q=80",
    cta: { href: "/products", label: "Shop Now" },
  },
  {
    id: "02",
    titleLine1: "Taste",
    titleLine2: "Home",
    body: "Porotta, idiyappam, snacks and ready-to-cook classics—flavours that feel like home.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=2000&q=80",
    cta: { href: "/products", label: "Shop Now" },
  },
] as const;

export const v5Story = {
  eyebrow: "Discover",
  title: "Our Story",
  headline: "KERA BRINGS KERALA TO YOUR TABLE",
  body: "We prepare traditional recipes with care, freeze them for convenience, and deliver authentic taste to households, retailers and foodservice partners across Europe.",
  points: [
    "Recipes rooted in Kerala home cooking",
    "Thoughtfully prepared for modern freezers",
  ],
  cta: { href: "/story", label: "About Us" },
  image:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80",
  badgeTop: "From God's Own Country",
  badgeCenter: "authentic taste",
  badgeBottom: "Made with Care",
} as const;

export type V5Product = {
  slug: string;
  name: string;
  price: number;
  compareAt: number | null;
  rating: number;
  image: string;
  category: string;
};

export const v5Trending: V5Product[] = [
  {
    slug: "porotta",
    name: "Kerala Porotta",
    price: 6.5,
    compareAt: null,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "idiyappam",
    name: "Soft Idiyappam",
    price: 5.9,
    compareAt: 6.5,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "vada",
    name: "Crisp Medu Vada",
    price: 5.5,
    compareAt: 6.2,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
];

/** Featured list — Colora-style filterable 4×2 grid */
export const v5FeaturedFilters = [
  { slug: "snacks", label: "Snacks", icon: "snacks" as const },
  { slug: "ready-to-cook", label: "Ready Cook", icon: "ready" as const },
  { slug: "pantry", label: "Pantry", icon: "pantry" as const },
  { slug: "breads", label: "Breads", icon: "breads" as const },
] as const;

export const v5Featured: V5Product[] = [
  {
    slug: "porotta",
    name: "Kerala Porotta",
    price: 6.5,
    compareAt: 7.2,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "chapati",
    name: "Soft Chapati",
    price: 4.9,
    compareAt: 5.5,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "appam",
    name: "Lace Appam",
    price: 6.2,
    compareAt: null,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "paratha",
    name: "Layered Paratha",
    price: 5.8,
    compareAt: 6.4,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "pathiri",
    name: "Malabar Pathiri",
    price: 5.2,
    compareAt: null,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "roti",
    name: "Whole Wheat Roti",
    price: 4.5,
    compareAt: 5.0,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "bhatura",
    name: "Fluffy Bhatura",
    price: 5.6,
    compareAt: null,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "naan",
    name: "Butter Naan",
    price: 5.9,
    compareAt: 6.5,
    rating: 0,
    category: "breads",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "idiyappam",
    name: "Soft Idiyappam",
    price: 5.9,
    compareAt: 6.5,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "vada",
    name: "Crisp Medu Vada",
    price: 5.5,
    compareAt: 6.2,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "bonda",
    name: "Potato Bonda",
    price: 5.8,
    compareAt: null,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "puttu",
    name: "Steamed Puttu",
    price: 5.4,
    compareAt: 6.0,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "pazham-pori",
    name: "Pazham Pori",
    price: 5.2,
    compareAt: null,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "samosa",
    name: "Vegetable Samosa",
    price: 4.8,
    compareAt: 5.4,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "cutlet",
    name: "Veg Cutlet",
    price: 5.0,
    compareAt: null,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "murukku",
    name: "Crispy Murukku",
    price: 4.2,
    compareAt: 4.8,
    rating: 0,
    category: "snacks",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "banana-roast",
    name: "Banana Roast",
    price: 7.2,
    compareAt: 7.9,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "elayada",
    name: "Elayada Leaf Parcel",
    price: 8.5,
    compareAt: 9.5,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "unnakaya",
    name: "Unnakaya",
    price: 7.9,
    compareAt: null,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "ada",
    name: "Steamed Ada",
    price: 6.8,
    compareAt: 7.4,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "kozhukkatta",
    name: "Kozhukkatta",
    price: 6.5,
    compareAt: null,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "idiappam-mix",
    name: "Idiyappam Mix",
    price: 5.5,
    compareAt: 6.0,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "avial-pack",
    name: "Avial Pack",
    price: 7.5,
    compareAt: null,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "sambar-pack",
    name: "Sambar Pack",
    price: 6.9,
    compareAt: 7.5,
    rating: 0,
    category: "ready-to-cook",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "pickle",
    name: "Kerala Mango Pickle",
    price: 4.5,
    compareAt: null,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "parippu",
    name: "Parippu Curry Pack",
    price: 6.8,
    compareAt: 7.5,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "coconut-oil",
    name: "Coconut Oil",
    price: 8.2,
    compareAt: null,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "matta-rice",
    name: "Matta Rice",
    price: 9.5,
    compareAt: 10.5,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "lemon-pickle",
    name: "Lemon Pickle",
    price: 4.2,
    compareAt: null,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "papadam",
    name: "Papadam Pack",
    price: 3.8,
    compareAt: 4.2,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "chamanthi",
    name: "Coconut Chamanthi",
    price: 4.9,
    compareAt: null,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "jaggery",
    name: "Palm Jaggery",
    price: 5.5,
    compareAt: 6.0,
    rating: 0,
    category: "pantry",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
];

/** Left orange promo beside trending products */
export const v5TrendingPromo = {
  script: "Porotta",
  image:
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
  href: "/products/porotta",
  bg: "#e8932e",
} as const;

export const v5Services = {
  background:
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2000&q=80",
  items: [
    {
      title: "Europe Ready",
      body: "Built for retail and foodservice partners across Europe",
      icon: "truck" as const,
    },
    {
      title: "Partner Support",
      body: "Dublin team ready to help with samples and supply",
      icon: "headset" as const,
    },
    {
      title: "Trusted Quality",
      body: "Careful preparation in every pack we ship",
      icon: "shield" as const,
    },
  ],
} as const;

export const v5Testimonial = {
  quote:
    "Porotta that tastes like home—our freezer is never without KERA. Simple to prepare and always consistent for family weekends.",
  name: "Anitha M.",
  role: "Dublin",
  image:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  bg: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
} as const;

export const v5Blog = {
  title: "Blog",
  posts: [
    {
      title: "How we bring Kerala flavours to Europe",
      date: "12 Jan 2026",
      excerpt:
        "A look at the recipes, care and freezer-friendly formats behind everyday KERA favourites for modern kitchens.",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
      href: "/story",
    },
    {
      title: "Sunday breakfast with idiyappam",
      date: "05 Jan 2026",
      excerpt:
        "Soft rice noodles, gentle flavours, and a simple way to share Kerala mornings at the family table.",
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
      href: "/story",
    },
  ],
} as const;

export const v5Newsletter = {
  title: "Subscribe Newsletter",
  body: "Get updates about new products, stockists and partner opportunities.",
} as const;

export const v5Contact = {
  phone: "+353 188 07982",
  phoneHref: "tel:+35318807982",
  email: "customercare@kerafoods.ie",
  address: "Unit 7, The Business Centre, Ballycoolin, Dublin 15, Ireland",
} as const;
