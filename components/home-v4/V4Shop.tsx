"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { v4Shop } from "@/lib/content-v4";

const GOLD = "#c59d5f";
const BG = "#111111";

function DiamondHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mb-6 flex items-center justify-center gap-2.5 font-display text-[0.95rem] font-normal tracking-[0.02em]"
      style={{ color: GOLD }}
    >
      <span className="inline-block h-[5px] w-[5px] rotate-45" style={{ background: GOLD }} />
      <span className="uppercase tracking-[0.12em]">{children}</span>
      <span className="inline-block h-[5px] w-[5px] rotate-45" style={{ background: GOLD }} />
    </h3>
  );
}

function Stars({ rating, align = "center" }: { rating: number; align?: "center" | "left" }) {
  return (
    <div
      className={`mt-1.5 flex gap-[2px] ${align === "center" ? "justify-center" : "justify-start"}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const filled = rating >= i + 1;
        const half = !filled && rating >= i + 0.5;
        return (
          <svg key={i} width="11" height="11" viewBox="0 0 24 24" aria-hidden>
            {half ? (
              <defs>
                <linearGradient id={`v4s-${i}`}>
                  <stop offset="50%" stopColor={GOLD} />
                  <stop offset="50%" stopColor="#3a3a3a" />
                </linearGradient>
              </defs>
            ) : null}
            <path
              d="M12 2l2.9 6.3L22 9.3l-5 4.7 1.4 7L12 17.8 5.6 21l1.4-7-5-4.7 7.1-1z"
              fill={filled ? GOLD : half ? `url(#v4s-${i})` : "#3a3a3a"}
            />
          </svg>
        );
      })}
    </div>
  );
}

function formatEuro(n: number) {
  return `€${n.toFixed(2)}`;
}

/** Benoit-style ornate product frame: outer rule + inset rule + top/bottom double accents */
function ProductFrame() {
  return (
    <>
      <span
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: `inset 0 0 0 1px ${GOLD}66` }}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-[5px]"
        style={{ boxShadow: `inset 0 0 0 1px ${GOLD}33` }}
        aria-hidden
      />
      {/* Top double line */}
      <span
        className="pointer-events-none absolute left-4 right-4 top-[1px] h-[3px]"
        style={{
          borderTop: `1px solid ${GOLD}88`,
          borderBottom: `1px solid ${GOLD}55`,
        }}
        aria-hidden
      />
      {/* Bottom double line */}
      <span
        className="pointer-events-none absolute bottom-[1px] left-4 right-4 h-[3px]"
        style={{
          borderTop: `1px solid ${GOLD}55`,
          borderBottom: `1px solid ${GOLD}88`,
        }}
        aria-hidden
      />
    </>
  );
}

type SortKey = "default" | "price-asc" | "price-desc" | "name";

export function V4ShopPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [tag, setTag] = useState<string | null>(null);
  const [rangeMin, setRangeMin] = useState(v4Shop.priceMin);
  const [rangeMax, setRangeMax] = useState(v4Shop.priceMax);
  const [sort, setSort] = useState<SortKey>("default");
  const [appliedMin, setAppliedMin] = useState(v4Shop.priceMin);
  const [appliedMax, setAppliedMax] = useState(v4Shop.priceMax);

  const filtered = useMemo(() => {
    let list = [...v4Shop.products];

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (tag) {
      list = list.filter((p) => p.tags.includes(tag));
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)),
      );
    }
    list = list.filter((p) => p.price >= appliedMin && p.price <= appliedMax);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return list;
  }, [category, tag, query, appliedMin, appliedMax, sort]);

  const bestsellers = v4Shop.products.filter((p) => p.rating >= 4.5).slice(0, 3);

  const onMinChange = (v: number) => {
    const next = Math.min(v, rangeMax - 0.5);
    setRangeMin(next);
  };
  const onMaxChange = (v: number) => {
    const next = Math.max(v, rangeMin + 0.5);
    setRangeMax(next);
  };

  return (
    <div className="bg-[#111111] text-white" style={{ background: BG }}>
      {/* Hero */}
      <section className="relative h-[36vh] min-h-[15rem] overflow-hidden md:h-[40vh]">
        <Image
          src={v4Shop.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/55 to-[#111111]/40" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-end justify-between px-6 pb-10 pt-28 md:px-12 md:pb-12">
          <h1 className="font-display text-[3.25rem] font-light leading-none tracking-tight text-white md:text-[4.5rem]">
            {v4Shop.title}
          </h1>
          <nav
            className="mb-2 hidden font-display text-[0.7rem] uppercase tracking-[0.32em] sm:block"
            style={{ color: GOLD }}
            aria-label="Breadcrumb"
          >
            <Link href="/v4" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="mx-2.5 opacity-50">+</span>
            <span>Shop</span>
          </nav>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-12 md:px-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 lg:py-16 xl:grid-cols-[280px_minmax(0,1fr)]">
        {/* —— Sidebar (match Benoit widgets) —— */}
        <aside className="space-y-11 lg:sticky lg:top-28 lg:self-start">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full border-0 border-b border-white/20 bg-transparent py-2.5 pr-8 font-body text-[0.9rem] text-white/90 outline-none placeholder:text-white/40 focus:border-[#c59d5f]"
            />
            <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-white/45">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </span>
          </label>

          <div>
            <DiamondHeading>Categories</DiamondHeading>
            <ul className="space-y-3">
              {v4Shop.categories.map((c) => (
                <li key={c.slug}>
                  <button
                    type="button"
                    onClick={() => setCategory(c.slug)}
                    className={`flex w-full items-center gap-2 text-left font-body text-[0.92rem] transition-colors ${
                      category === c.slug ? "text-white" : "text-white/55 hover:text-white"
                    }`}
                  >
                    <span className="text-[0.7rem]" style={{ color: GOLD }} aria-hidden>
                      ›
                    </span>
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <DiamondHeading>Price Range</DiamondHeading>
            <div className="relative mx-1 h-5">
              <div className="absolute left-0 right-0 top-[9px] h-px bg-white/15" />
              <div
                className="absolute top-[9px] h-px"
                style={{
                  left: `${((rangeMin - v4Shop.priceMin) / (v4Shop.priceMax - v4Shop.priceMin)) * 100}%`,
                  right: `${100 - ((rangeMax - v4Shop.priceMin) / (v4Shop.priceMax - v4Shop.priceMin)) * 100}%`,
                  background: GOLD,
                }}
              />
              <input
                type="range"
                min={v4Shop.priceMin}
                max={v4Shop.priceMax}
                step={0.5}
                value={rangeMin}
                onChange={(e) => onMinChange(Number(e.target.value))}
                className="v4-dual absolute inset-0 z-20 w-full"
                aria-label="Minimum price"
              />
              <input
                type="range"
                min={v4Shop.priceMin}
                max={v4Shop.priceMax}
                step={0.5}
                value={rangeMax}
                onChange={(e) => onMaxChange(Number(e.target.value))}
                className="v4-dual absolute inset-0 z-30 w-full"
                aria-label="Maximum price"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <p className="font-body text-[0.9rem] text-white/70">
                Price:{" "}
                <span style={{ color: GOLD }}>
                  {formatEuro(rangeMin)} — {formatEuro(rangeMax)}
                </span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setAppliedMin(rangeMin);
                  setAppliedMax(rangeMax);
                }}
                className="font-display text-[0.95rem] italic underline decoration-[#c59d5f]/70 underline-offset-4 transition-colors hover:text-white"
                style={{ color: GOLD }}
              >
                Filter
              </button>
            </div>
          </div>

          <div>
            <DiamondHeading>Tags</DiamondHeading>
            <ul className="flex flex-wrap gap-2">
              {v4Shop.tags.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => setTag(tag === t ? null : t)}
                    className={`rounded-sm px-3 py-1.5 font-body text-[0.78rem] capitalize transition-colors ${
                      tag === t
                        ? "bg-[#c59d5f] text-[#111]"
                        : "bg-[#1c222c] text-white/70 hover:bg-[#252b36] hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <DiamondHeading>Bestsellers</DiamondHeading>
            <ul className="space-y-5">
              {bestsellers.map((p) => (
                <li key={p.slug} className="flex items-start gap-3.5">
                  <Link
                    href={`#${p.slug}`}
                    className="relative mt-0.5 h-[58px] w-[58px] shrink-0 overflow-hidden rounded-full"
                  >
                    <Image src={p.image} alt="" fill sizes="58px" className="object-cover" />
                  </Link>
                  <div className="min-w-0 pt-0.5 text-left">
                    <Link
                      href={`#${p.slug}`}
                      className="font-display text-[0.95rem] leading-snug text-white/90 transition-colors hover:text-[#c59d5f]"
                    >
                      {p.name}
                    </Link>
                    <Stars rating={p.rating} align="left" />
                    <p className="mt-1 font-display text-[0.95rem]" style={{ color: GOLD }}>
                      {formatEuro(p.price)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <DiamondHeading>Cart</DiamondHeading>
            <p className="text-center font-body text-[0.9rem] text-white/45">No products in the cart.</p>
          </div>
        </aside>

        {/* —— Product grid —— */}
        <div>
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-body text-[0.88rem] text-white/50">
              Showing {filtered.length === 0 ? 0 : 1}–{filtered.length} of {v4Shop.products.length}{" "}
              results
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="cursor-pointer appearance-none border-0 bg-transparent py-1 font-body text-[0.88rem] text-white/70 outline-none"
              aria-label="Sort products"
            >
              <option value="default" className="bg-[#111]">
                Default sorting
              </option>
              <option value="name" className="bg-[#111]">
                Sort by name
              </option>
              <option value="price-asc" className="bg-[#111]">
                Price: low to high
              </option>
              <option value="price-desc" className="bg-[#111]">
                Price: high to low
              </option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="py-24 text-center font-body text-white/45">No products match your filters.</p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
              {filtered.map((product) => (
                <li key={product.slug} id={product.slug} className="scroll-mt-32">
                  <article className="group relative flex h-full flex-col items-center bg-[#111111] px-6 pb-9 pt-11 text-center">
                    <ProductFrame />

                    {product.sale ? (
                      <span className="absolute left-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#d4b896] font-body text-[0.62rem] font-semibold uppercase tracking-wide text-[#1a1a1a]">
                        Sale!
                      </span>
                    ) : null}

                    <Link
                      href={`/products/${product.slug}`}
                      className="relative z-10 mb-7 block aspect-square w-[72%] max-w-[11.5rem] overflow-hidden rounded-full bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(197,157,95,0.15)] transition-transform duration-500 group-hover:scale-[1.04]"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="184px"
                        className="object-cover"
                      />
                    </Link>

                    <h2 className="relative z-10 max-w-[14rem] font-display text-[1.35rem] font-light leading-[1.25] text-white md:text-[1.45rem]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="transition-colors hover:text-[#c59d5f]"
                      >
                        {product.name}
                      </Link>
                    </h2>

                    <p className="relative z-10 mt-2.5 font-display text-[1.15rem]" style={{ color: GOLD }}>
                      {product.compareAt ? (
                        <>
                          <span className="mr-2 text-[0.95rem] text-white/30 line-through">
                            {formatEuro(product.compareAt)}
                          </span>
                          {formatEuro(product.price)}
                        </>
                      ) : (
                        formatEuro(product.price)
                      )}
                    </p>

                    <div className="relative z-10 mt-1">
                      <Stars rating={product.rating} />
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <style jsx global>{`
        .v4-dual {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          pointer-events: none;
          height: 20px;
          margin: 0;
          padding: 0;
        }
        .v4-dual::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          pointer-events: auto;
          width: 12px;
          height: 12px;
          background: ${GOLD};
          transform: rotate(45deg);
          border: none;
          border-radius: 1px;
          cursor: pointer;
          box-shadow: 0 0 0 2px #111111;
          margin-top: -1px;
        }
        .v4-dual::-moz-range-thumb {
          pointer-events: auto;
          width: 12px;
          height: 12px;
          background: ${GOLD};
          transform: rotate(45deg);
          border: none;
          border-radius: 1px;
          cursor: pointer;
        }
        .v4-dual::-webkit-slider-runnable-track {
          height: 2px;
          background: transparent;
        }
        .v4-dual::-moz-range-track {
          height: 2px;
          background: transparent;
          border: none;
        }
      `}</style>
    </div>
  );
}
