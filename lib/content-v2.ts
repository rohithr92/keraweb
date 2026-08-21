/** Homepage v2 — structure inspired by modern D2C food brands (e.g. ecavo.in), KERA-original copy. */

export const v2TopBar = {
  links: [
    { href: "/partnership", label: "Become a Distributor" },
    { href: "/stockists", label: "Find a Stockist" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const v2Nav = [
  { href: "/v2", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/story", label: "Our Story" },
  { href: "/about", label: "Quality" },
  { href: "/partnership", label: "Distributors" },
  { href: "/contact", label: "Contact" },
] as const;

export const v2Hero = {
  eyebrow: "From Kerala kitchens to Europe",
  headline: "Born in Kerala.\nBuilt for Every Kitchen.",
  support:
    "Authentic South Indian frozen foods—traditional recipes, quality ingredients, ready for European homes and partners.",
  trustLine: "Trusted flavours for families, retailers and foodservice across Europe.",
  primaryCta: { href: "/products", label: "Order Now" },
  secondaryCta: { href: "/products", label: "View Products" },
  image: {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1400&q=80",
    alt: "KERA-style porotta ready to serve",
  },
  badges: [
    "Traditional recipes",
    "Quality ingredients",
    "Frozen freshness",
    "Europe-ready",
    "Partner-friendly packs",
  ],
} as const;

export const v2WhereToBuy = {
  headline: "Where to buy",
  body: "Look for KERA at Asian grocery stores, selected retailers and through our distribution partners. Stockist search is coming soon.",
  cta: { href: "/stockists", label: "Find a Stockist" },
  channels: ["Asian grocery", "Retail partners", "Foodservice", "Wholesale"],
} as const;

export const v2Kitchen = {
  eyebrow: "From our kitchen to yours",
  headline: "Real food.\nReal taste.",
  body: "No shortcuts on flavour. KERA brings Kerala classics to the freezer aisle—so you can cook with confidence on busy weeknights.",
  cta: { href: "/story", label: "See Our Story" },
  image: {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80",
    alt: "Colourful South Indian meal spread",
  },
} as const;

export const v2Promo = {
  label: "Partner special",
  headline: "Bring KERA to your shelves",
  body: "Distributors and retailers—grow with authentic South Indian favourites your customers already know.",
  cta: { href: "/partnership", label: "Become a Partner →" },
} as const;

export const v2Recipe = {
  eyebrow: "Serving idea of the week",
  title: "Porotta & Curry Night",
  body: "Warm flaky porotta with your favourite curry—ready in minutes from the freezer. A Kerala classic for European weeknights.",
  meta: "About 20 min · Uses KERA Porotta",
  cta: { href: "/products/porotta", label: "View product" },
  image: {
    src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
    alt: "Curry and bread meal",
  },
} as const;

export const v2Presence = {
  headline: "Built for how Europe eats",
  items: [
    { title: "Households", body: "Familiar tastes for diaspora kitchens and curious cooks alike." },
    { title: "Retail", body: "Clear categories and packs designed for grocery shelves." },
    { title: "Foodservice", body: "Consistent products for restaurants and catering." },
    { title: "Wholesale", body: "Partner with KERA to expand your South Indian range." },
  ],
} as const;

export const v2B2b = {
  headline: "B2B partners",
  body: "Wholesale supply for distributors, Asian grocery, supermarkets, restaurants and private-label conversations.",
  cta: { href: "/partnership", label: "Talk to our team" },
  types: ["Distributors", "Supermarkets", "Asian stores", "Restaurants", "Foodservice", "Private label"],
} as const;

export const v2Stories = {
  headline: "What our community says",
  subhead: "Voices from kitchens across Europe. Replace with verified reviews as they arrive.",
  items: [
    {
      quote:
        "Porotta that tastes like home. We keep a pack in the freezer for Sunday breakfast.",
      name: "Anitha M.",
      place: "Dublin",
      product: "Porotta",
    },
    {
      quote: "Easy to prepare idiyappam—our kids ask for it every weekend.",
      name: "James & Priya",
      place: "London",
      product: "Idiyappam",
    },
    {
      quote: "Reliable quality for our grocery customers who know these snacks by name.",
      name: "Retail partner",
      place: "Netherlands",
      product: "Range",
    },
  ],
} as const;

export const v2Difference = {
  headline: "Why families choose KERA",
  subhead: "What sets us apart.",
  items: [
    {
      title: "Traditional recipes",
      body: "Food rooted in Kerala home cooking—flavours people recognise instantly.",
    },
    {
      title: "Made for modern kitchens",
      body: "Frozen convenience without giving up the taste of traditional preparation.",
    },
    {
      title: "Clear product information",
      body: "Ingredients, allergens and storage details presented simply as we expand the catalogue.",
    },
  ],
} as const;

export const v2MadeWith = {
  headline: "Made with KERA",
  subhead: "Real dishes, real tables. Ideas for serving our signature products.",
  items: [
    {
      name: "Flaky Porotta",
      product: "Porotta",
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Idiyappam Breakfast",
      product: "Idiyappam",
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Crisp Vada",
      product: "Vada",
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Banana Roast",
      product: "Banana Roast",
      image:
        "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Elayada Treat",
      product: "Elayada",
      image:
        "https://images.unsplash.com/photo-1606491956689-2ea866880067?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Curry Night",
      product: "Ready to Cook",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
    },
  ],
} as const;

export const v2Products = {
  headline: "Featured products",
  subhead: "From our range to your freezer.",
  items: [
    {
      slug: "porotta",
      name: "Porotta",
      category: "Frozen Breads",
      bestFor: "Curry nights, breakfasts",
      blurb: "Flaky layered flatbread—an everyday Kerala essential.",
      badge: "Signature",
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "idiyappam",
      name: "Idiyappam",
      category: "Breakfast & Snacks",
      bestFor: "Light meals, breakfast",
      blurb: "Soft rice noodles, gently steamed and freezer-ready.",
      badge: null,
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "vada",
      name: "Vada",
      category: "Breakfast & Snacks",
      bestFor: "Snacking, gatherings",
      blurb: "Crisp outside, soft within—a classic favourite.",
      badge: null,
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "banana-roast",
      name: "Banana Roast",
      category: "Ready to Cook",
      bestFor: "Sweet sides, snacks",
      blurb: "Plantain comfort, simply prepared.",
      badge: null,
      image:
        "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
    },
  ],
} as const;

export const v2Order = {
  headline: "Get KERA near you",
  body: "Find stockists, talk to distribution, or explore the full product range online.",
  ctas: [
    { href: "/stockists", label: "Find a Stockist" },
    { href: "/products", label: "Browse Full Range" },
    { href: "/partnership", label: "Wholesale Inquiry" },
  ],
} as const;

export const v2Faq = {
  headline: "Frequently asked questions",
  items: [
    {
      q: "What is KERA Foods?",
      a: "KERA Foods is a South Indian food brand bringing authentic Kerala frozen snacks and ready-to-cook products to European households, retail and foodservice.",
    },
    {
      q: "Where can I buy KERA products?",
      a: "KERA is available through wholesale partners and selected retailers across Europe. Use Find a Stockist or contact us for your market—verified locations will be listed as confirmed.",
    },
    {
      q: "How can I become a KERA distributor?",
      a: "Visit our Partnership page or email customercare@kerafoods.ie. We work with distributors, Asian grocery, supermarkets and foodservice partners.",
    },
    {
      q: "Do you publish dietary certifications on the website?",
      a: "We only display dietary or certification claims that KERA has verified for each product. Product pages will show ingredients, allergens and storage as that information is confirmed.",
    },
  ],
} as const;
