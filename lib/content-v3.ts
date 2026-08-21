/** Homepage v3 — premium ivory editorial with floating Kerala ingredients hero. */

export const v3Nav = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
] as const;

export const v3Hero = {
  eyebrow: "KERA Foods",
  headlineLine1: "AUTHENTIC KERALA.",
  headlineLine2: "MADE FOR YOUR TABLE.",
  support:
    "Traditional Kerala recipes, carefully prepared and frozen for European kitchens—quality ingredients and the comforting taste of home.",
  primaryCta: { href: "/products", label: "Explore Products" },
  product: {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    alt: "KERA Foods signature porotta product",
    label: "KERA Porotta",
  },
} as const;

/** Independent floating ingredients — desktop shows all; mobile uses mobile:true only. */
export const v3Ingredients = [
  {
    id: "coconut",
    label: "Fresh coconut",
    src: "https://images.unsplash.com/photo-1559181567-c3190bdacba4?auto=format&fit=crop&w=300&q=80",
    depth: 34,
    size: "lg",
    pos: "left-[2%] top-[12%]",
    mobile: true,
    duration: 9,
    delay: 0,
    rotate: -8,
  },
  {
    id: "banana",
    label: "Banana",
    src: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=300&q=80",
    depth: 26,
    size: "md",
    pos: "right-[4%] top-[8%]",
    mobile: true,
    duration: 11,
    delay: 0.6,
    rotate: 10,
  },
  {
    id: "curry-leaves",
    label: "Curry leaves",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=300&q=80",
    depth: 40,
    size: "sm",
    pos: "left-[8%] top-[48%]",
    mobile: true,
    duration: 8,
    delay: 1.2,
    rotate: 6,
  },
  {
    id: "cardamom",
    label: "Cardamom",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=200&q=80",
    depth: 22,
    size: "xs",
    pos: "right-[12%] top-[42%]",
    mobile: false,
    duration: 10,
    delay: 0.3,
    rotate: -4,
  },
  {
    id: "pepper",
    label: "Black pepper",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=80",
    depth: 30,
    size: "xs",
    pos: "left-[18%] bottom-[18%]",
    mobile: false,
    duration: 12,
    delay: 1.8,
    rotate: 12,
  },
  {
    id: "chilli",
    label: "Dried red chilli",
    src: "https://images.unsplash.com/photo-1588252303782-cb8011eb9f34?auto=format&fit=crop&w=240&q=80",
    depth: 36,
    size: "sm",
    pos: "right-[2%] bottom-[22%]",
    mobile: true,
    duration: 9.5,
    delay: 0.9,
    rotate: -14,
  },
  {
    id: "turmeric",
    label: "Turmeric",
    src: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=240&q=80",
    depth: 18,
    size: "sm",
    pos: "left-[28%] top-[6%]",
    mobile: false,
    duration: 13,
    delay: 2.1,
    rotate: 5,
  },
  {
    id: "jackfruit",
    label: "Jackfruit",
    src: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=300&q=80",
    depth: 28,
    size: "md",
    pos: "right-[18%] bottom-[8%]",
    mobile: false,
    duration: 10.5,
    delay: 1.4,
    rotate: 7,
  },
  {
    id: "mustard",
    label: "Mustard seeds",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=180&q=80",
    depth: 20,
    size: "xs",
    pos: "left-[40%] bottom-[6%]",
    mobile: false,
    duration: 8.5,
    delay: 0.5,
    rotate: -6,
  },
] as const;

export const v3SideNav = [
  { id: "fresh", label: "Fresh" },
  { id: "source", label: "Source" },
  { id: "goals", label: "Occasions" },
  { id: "trusted", label: "Trusted" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "ingredients", label: "Flavours" },
  { id: "community", label: "Community" },
  { id: "table", label: "Table" },
] as const;

export const v3Source = {
  id: "source",
  headline: "Homemade Flavours, Ready Daily",
  subhead: "Frozen with care",
  body: "Streamlined for YOUR lifestyle—weeknight dinners, weekend gatherings, and everything in between.",
} as const;

export const v3Occasions = {
  id: "goals",
  headline: "Whatever Your Occasion",
  subhead: "High quality foods for ANY table",
  items: [
    {
      title: "Weeknight",
      tag: "Quick comfort",
      meals: [
        { when: "Breakfast", name: "Idiyappam & coconut milk" },
        { when: "Lunch", name: "Porotta with leftover curry" },
        { when: "Dinner", name: "Vada & chutney platter" },
      ],
    },
    {
      title: "Gathering",
      tag: "Share the table",
      meals: [
        { when: "Starters", name: "Banana roast & pickles" },
        { when: "Mains", name: "Porotta feast" },
        { when: "Sweet", name: "Elayada for dessert" },
      ],
    },
    {
      title: "Everyday",
      tag: "Taste of home",
      meals: [
        { when: "Breakfast", name: "Soft idiyappam" },
        { when: "Lunch", name: "Ready-to-cook curry night" },
        { when: "Snack", name: "Crisp vada break" },
      ],
    },
  ],
} as const;

export const v3Partners = {
  id: "trusted",
  headline: "Partners that choose KERA",
  body: "Built for distributors, Asian grocery, foodservice and households across Europe.",
  items: [
    { title: "Distributors", body: "Expand your South Indian range with a credible brand." },
    { title: "Retail", body: "Clear categories customers recognise on the shelf." },
    { title: "Foodservice", body: "Consistent products for restaurants and catering." },
    { title: "Households", body: "The taste of Kerala, ready from the freezer." },
  ],
} as const;

export const v3Audiences = {
  id: "lifestyle",
  headline: "Designed for Your Taste, Built for Your Day.",
  items: [
    {
      title: "Professional",
      tagline: "Fuel Your Hustle.",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
    },
    {
      title: "Family",
      tagline: "Nourish Who Matters Most.",
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80",
    },
    {
      title: "Food Lovers",
      tagline: "Celebrate Authentic Flavour.",
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
    },
  ],
} as const;

export const v3Flavours = {
  id: "ingredients",
  eyebrow: "Flavours that matter",
  titles: ["Flaky Porotta with Curry", "Idiyappam Breakfast Bowl"],
} as const;

export const v3Kitchen = {
  id: "community",
  eyebrow: "Where the magic begins",
  headline: "Our kitchen in action",
  body: "Recipes rooted in Kerala home cooking—prepared with care for European freezers and busy days.",
} as const;

export const v3Table = {
  id: "table",
  eyebrow: "It's a Lifestyle",
  headline: "Are you ready for KERA?",
  body: "Explore the range, find a stockist, or partner with us for wholesale.",
  cta: { href: "/products", label: "Get Started" },
} as const;

export const v3Testimonials = [
  {
    quote:
      "Porotta that tastes like home. We keep a pack ready for Sunday breakfast.",
    name: "Anitha M.",
    role: "Dublin household",
  },
  {
    quote: "Easy idiyappam for the kids—simple to prepare, always requested again.",
    name: "James & Priya",
    role: "London family",
  },
  {
    quote: "Reliable quality for grocery customers who know these snacks by name.",
    name: "Retail partner",
    role: "Netherlands",
  },
] as const;
