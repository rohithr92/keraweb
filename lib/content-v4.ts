/** Homepage v4 — dark luxury restaurant layout inspired by Benoit demo. KERA-original. */

export const v4Nav = [
  { href: "/v4", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/v4/shop", label: "Shop" },
  { href: "/story", label: "Story" },
  { href: "/stockists", label: "Stockists" },
  { href: "/contact", label: "Contacts" },
] as const;

export const v4Hero = {
  script: "Welcome to KERA Foods",
  title: "Taste Kerala Cuisine",
  body: "An organic space reflective of nature-inspired Kerala cooking—frozen for European tables, crafted with care for home and hospitality.",
  cta: { href: "/v4/shop", label: "Discover More" },
  leftImage:
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
  rightImage:
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
  seal: "Authentic Kerala flavours across Europe",
} as const;

export const v4About = {
  script: "About Us",
  title: "From God's Own Country",
  body: "KERA Foods brings traditional Kerala recipes to Europe—carefully prepared, frozen for convenience, and made for households, retailers and foodservice partners who value authentic taste.",
  quote: "Tell us how you cook at home, and we will help you bring Kerala to the table.",
  cta: { href: "/story", label: "Discover More" },
  since: "Since Kerala",
  mainImage:
    "https://images.unsplash.com/photo-1414235477422-25601962fdf4?auto=format&fit=crop&w=1200&q=80",
  overlayImage:
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80",
} as const;

export const v4Menu = {
  script: "From Our Menu",
  title: "Try Our Special Offers",
  note: "Signature favourites from the KERA kitchen. Availability varies by market.",
  items: [
    {
      name: "Porotta",
      desc: "Flaky layered Kerala flatbread",
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
      href: "/v4/shop",
    },
    {
      name: "Idiyappam",
      desc: "Soft steamed rice string hoppers",
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80",
      href: "/v4/shop",
    },
    {
      name: "Vada",
      desc: "Crisp classic South Indian snack",
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
      href: "/v4/shop",
    },
    {
      name: "Banana Roast",
      desc: "Sweet plantain comfort classic",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
      href: "/v4/shop",
    },
  ],
} as const;

export type V4ShopProduct = {
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAt: number | null;
  rating: number;
  sale: boolean;
  tags: string[];
  image: string;
};

/** Benoit-style shop catalogue — display prices are layout placeholders; enquire for wholesale. */
export const v4Shop = {
  title: "Shop",
  heroImage:
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=2000&q=80",
  categories: [
    { slug: "all", label: "All Products" },
    { slug: "frozen-breads", label: "Frozen Breads" },
    { slug: "breakfast-snacks", label: "Breakfast & Snacks" },
    { slug: "ready-to-cook", label: "Ready to Cook" },
    { slug: "pantry", label: "Pantry Favourites" },
  ],
  tags: [
    "porotta",
    "kerala",
    "frozen",
    "breakfast",
    "snacks",
    "breads",
    "ready to cook",
    "south indian",
  ] as string[],
  priceMin: 4,
  priceMax: 18,
  products: [
    {
      slug: "porotta",
      name: "Kerala Porotta",
      category: "frozen-breads",
      price: 6.5,
      compareAt: null,
      rating: 5,
      sale: false,
      tags: ["porotta", "breads", "frozen", "kerala"],
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "idiyappam",
      name: "Soft Idiyappam",
      category: "breakfast-snacks",
      price: 5.9,
      compareAt: null,
      rating: 4.5,
      sale: false,
      tags: ["breakfast", "frozen", "kerala"],
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "vada",
      name: "Crisp Medu Vada",
      category: "breakfast-snacks",
      price: 5.5,
      compareAt: 6.5,
      rating: 4.5,
      sale: true,
      tags: ["snacks", "breakfast", "south indian"],
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "banana-roast",
      name: "Banana Roast",
      category: "ready-to-cook",
      price: 7.2,
      compareAt: null,
      rating: 4,
      sale: false,
      tags: ["ready to cook", "kerala"],
      image:
        "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "chapati",
      name: "Soft Chapati",
      category: "frozen-breads",
      price: 4.9,
      compareAt: null,
      rating: 4,
      sale: false,
      tags: ["breads", "frozen"],
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "bonda",
      name: "Potato Bonda",
      category: "breakfast-snacks",
      price: 5.8,
      compareAt: null,
      rating: 4.5,
      sale: false,
      tags: ["snacks", "south indian"],
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "elayada",
      name: "Elayada Leaf Parcel",
      category: "ready-to-cook",
      price: 8.5,
      compareAt: 9.5,
      rating: 5,
      sale: true,
      tags: ["ready to cook", "kerala"],
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "unnakaya",
      name: "Unnakaya",
      category: "ready-to-cook",
      price: 7.9,
      compareAt: null,
      rating: 4.5,
      sale: false,
      tags: ["ready to cook", "kerala", "snacks"],
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "appam",
      name: "Lace Appam",
      category: "frozen-breads",
      price: 6.2,
      compareAt: null,
      rating: 5,
      sale: false,
      tags: ["breads", "breakfast", "kerala"],
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "pickle",
      name: "Kerala Mango Pickle",
      category: "pantry",
      price: 4.5,
      compareAt: null,
      rating: 4,
      sale: false,
      tags: ["pantry", "kerala"],
      image:
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "puttu",
      name: "Steamed Puttu",
      category: "breakfast-snacks",
      price: 5.4,
      compareAt: null,
      rating: 4.5,
      sale: false,
      tags: ["breakfast", "kerala"],
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "parippu",
      name: "Parippu Curry Pack",
      category: "ready-to-cook",
      price: 6.8,
      compareAt: null,
      rating: 3.5,
      sale: false,
      tags: ["ready to cook", "south indian"],
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    },
  ] as V4ShopProduct[],
};

export const v4Cta = {
  script: "Partnership",
  title: "Book a Partnership",
  body: "Retailers, restaurants and distributors across Europe—let’s bring authentic Kerala flavours to your customers.",
  cta: { href: "/partnership", label: "Become a Partner" },
  image:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80",
} as const;

export const v4Contact = {
  phone: "+353 188 07982",
  phoneHref: "tel:+35318807982",
  email: "customercare@kerafoods.ie",
  address: ["Unit 7, The Business Centre", "Ballycoolin, Dublin 15, Ireland"],
} as const;
