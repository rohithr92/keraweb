export const site = {
  name: "KERA",
  fullName: "KERA Foods",
  tagline: "Authentic Kerala flavours, thoughtfully prepared for modern tables.",
  email: "customercare@kerafoods.ie",
  phone: "+353 188 07982",
  phoneHref: "tel:+35318807982",
  address: {
    lines: [
      "Unit 7, The Business Centre",
      "618 Northwest Logistics Park",
      "Ballycoolin, Dublin 15, Ireland",
      "D15V00Y",
    ],
  },
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    linkedin: null as string | null,
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
] as const;

export const shopCta = {
  href: "/products",
  label: "Shop Now",
} as const;

export const hero = {
  headline: "Authentic Kerala Flavours, Made with Love",
  support:
    "KERA Foods brings traditional Kerala recipes to your kitchen—quality ingredients, careful preparation, and the comforting taste of home.",
  primaryCta: { href: "/products", label: "Explore Products" },
  secondaryCta: { href: "/story", label: "Our Story" },
  image: {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1800&q=80",
    alt: "Freshly prepared Kerala-style flatbread and sides",
  },
} as const;

export const categoriesSection = {
  headline: "Taste the Flavours of Kerala",
  intro:
    "From flaky breads to breakfast favourites and ready-to-cook classics—discover the foods that make Kerala kitchens feel like home.",
} as const;

export const categories = [
  {
    slug: "frozen-breads",
    name: "Frozen Breads",
    description: "Layered porotta and traditional breads, ready for the table.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80",
  },
  {
    slug: "breakfast-snacks",
    name: "Breakfast & Snacks",
    description: "Idiyappam, vada and everyday favourites for any time of day.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80",
  },
  {
    slug: "ready-to-cook",
    name: "Ready to Cook",
    description: "Comforting meals and snacks prepared with care, frozen for convenience.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    slug: "pantry",
    name: "Pantry Favourites",
    description: "Pickles, rice and essentials that complete a Kerala meal.",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80",
  },
] as const;

export const aboutHome = {
  eyebrow: "Our Story",
  headline: "Recipes that travelled with us.",
  body: "KERA Foods began with a simple wish—to share the authentic taste of Kerala with families across Europe. We honour traditional recipes, quality ingredients and the warmth of home cooking in every product we make.",
  cta: { href: "/story", label: "Discover Our Story" },
  badge: "From Kerala kitchens",
  image: {
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
    alt: "Spices and ingredients prepared for traditional cooking",
  },
} as const;

export const featuredSection = {
  headline: "Signature favourites",
  intro: "A few of the products our customers return to again and again.",
} as const;

export const featuredProducts = [
  {
    slug: "porotta",
    name: "Porotta",
    description: "Flaky, layered and unmistakably Kerala—perfect with curry or a simple egg roast.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "idiyappam",
    name: "Idiyappam",
    description: "Soft rice noodles for gentle breakfasts and light meals.",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    slug: "vada",
    name: "Vada",
    description: "Crisp outside, soft within—a classic snack for any gathering.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
  {
    slug: "banana-roast",
    name: "Banana Roast",
    description: "Sweet plantain, simply prepared—comfort in every bite.",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=900&q=80",
    featured: false,
  },
] as const;

export const promo = {
  headline: "Bring Kerala to Your Table",
  support: "Stock your freezer with authentic flavours—ready when you are, for weeknights and celebrations alike.",
  cta: { href: "/products", label: "Shop Now" },
  image: {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1800&q=80",
    alt: "A colourful spread of South Indian dishes",
  },
} as const;

export const whyChoose = {
  headline: "Why choose KERA",
  items: [
    {
      title: "Authentic Kerala Recipes",
      body: "Food rooted in traditional recipes people recognise and love.",
      icon: "leaf" as const,
    },
    {
      title: "Quality Ingredients",
      body: "Careful sourcing so every pack reflects the standard we set for ourselves.",
      icon: "bowl" as const,
    },
    {
      title: "Traditional Taste",
      body: "Textures and flavours that feel like home—without the hours of prep.",
      icon: "flame" as const,
    },
    {
      title: "Made with Care",
      body: "Prepared thoughtfully for European kitchens, freezers and busy days.",
      icon: "heart" as const,
    },
  ],
} as const;

export const tradition = {
  eyebrow: "Heritage",
  headline: "A taste shaped by place.",
  body: "From coconut groves and spice gardens to family tables, Kerala’s food culture is generous and grounded. KERA carries that spirit forward—modern convenience without losing the soul of the recipe.",
  image: {
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
    alt: "Palm-lined waterways at dusk in Kerala",
  },
} as const;

/** Placeholder community voices for layout — replace with verified quotes when available. */
export const testimonials = [
  {
    quote:
      "Finally, porotta that tastes like the ones from home. My freezer is never without KERA.",
    name: "Anitha M.",
    location: "Dublin",
  },
  {
    quote:
      "We introduced friends to idiyappam through KERA—simple to prepare, and everyone asked for more.",
    name: "James & Priya",
    location: "London",
  },
  {
    quote:
      "Reliable quality for our small grocery. Customers recognise the flavours immediately.",
    name: "Retail partner",
    location: "Netherlands",
  },
] as const;

export const finalCta = {
  headline: "Bring Authentic Kerala Taste Home",
  support: "Explore the full KERA Foods range and find the flavours that belong on your table.",
  cta: { href: "/products", label: "Explore KERA Foods" },
  image: {
    src: "https://images.unsplash.com/photo-1606491956689-2ea866880067?auto=format&fit=crop&w=1600&q=80",
    alt: "Warmly lit traditional snack ready to serve",
  },
} as const;

export const footer = {
  brandStatement:
    "KERA Foods brings authentic Kerala flavours to Europe—quality ingredients, traditional recipes and the comfort of home cooking.",
  nav: [
    { href: "/", label: "Home" },
    { href: "/v2", label: "Home (D2C)" },
    { href: "/v3", label: "Home (Lifestyle)" },
    { href: "/v4", label: "Home (Restaurant)" },
    { href: "/v5", label: "Home (Organic)" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/story", label: "Our Story" },
    { href: "/contact", label: "Contact" },
  ],
  products: [
    { href: "/products/frozen-breads", label: "Frozen Breads" },
    { href: "/products/breakfast-snacks", label: "Breakfast & Snacks" },
    { href: "/products/ready-to-cook", label: "Ready to Cook" },
    { href: "/products/pantry", label: "Pantry Favourites" },
  ],
} as const;

export const inquiryCopy = {
  title: "Become a KERA Partner",
  body: "Tell us about your market and how you’d like to work with KERA.",
} as const;

export const volumeOptions = [
  "Exploring / sampling",
  "Small wholesale (under 50 cases / month)",
  "Mid wholesale (50–200 cases / month)",
  "Large wholesale (200+ cases / month)",
  "Distributor / multi-region",
] as const;
