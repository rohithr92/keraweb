"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  type V5Product,
  v5Blog,
  v5Contact,
  v5Featured,
  v5FeaturedFilters,
  v5HeroSlides,
  v5Nav,
  v5Newsletter,
  v5Services,
  v5Story,
  v5Testimonial,
  v5Trending,
  v5TrendingPromo,
} from "@/lib/content-v5";

const GREEN = "#7a9e3d";

function formatEuro(n: number) {
  return `€${n.toFixed(2)}`;
}

function OutlineStars() {
  return (
    <div className="flex justify-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24">
          <path
            d="M12 2l2.9 6.3L22 9.3l-5 4.7 1.4 7L12 17.8 5.6 21l1.4-7-5-4.7 7.1-1z"
            fill="none"
            stroke={GREEN}
            strokeWidth="1.3"
          />
        </svg>
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: V5Product }) {
  return (
    <article className="group flex h-full flex-col items-center px-3 pb-8 pt-6 text-center sm:px-4">
      <Link
        href={`/products/${product.slug}`}
        className="relative mb-5 aspect-[3/4] w-full max-w-[200px] overflow-hidden bg-white"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="200px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <OutlineStars />
      <h3 className="mt-3 font-display text-[1.05rem] font-bold text-[#333]">
        <Link href={`/products/${product.slug}`} className="hover:text-[#7a9e3d]">
          {product.name}
        </Link>
      </h3>
      <p className="mt-2 font-display text-[0.95rem]">
        {product.compareAt ? (
          <>
            <span className="font-semibold" style={{ color: GREEN }}>
              {formatEuro(product.price)}
            </span>
            <span className="ml-2 text-[#bbb] line-through">{formatEuro(product.compareAt)}</span>
          </>
        ) : (
          <span className="font-semibold" style={{ color: GREEN }}>
            {formatEuro(product.price)}
          </span>
        )}
      </p>
    </article>
  );
}

function ServiceIcon({ icon }: { icon: "truck" | "headset" | "shield" }) {
  const cls = "h-8 w-8 text-white";
  if (icon === "truck") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M1 8h12v9H1zM13 11h4l3 3v3h-7v-6z" />
        <circle cx="6" cy="19" r="1.5" />
        <circle cx="17" cy="19" r="1.5" />
        <circle cx="18" cy="8" r="3" strokeDasharray="2 2" />
      </svg>
    );
  }
  if (icon === "headset") {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M4 14v-3a8 8 0 0116 0v3" />
        <path d="M4 14a2 2 0 002 2h1v-5H6a2 2 0 00-2 2zM18 11h-1v5h1a2 2 0 002-2v-1a2 2 0 00-2-2z" />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4 8h14v8H4zM7 16v2M15 16v2M8 8V6h8v2" />
    </svg>
  );
}

function FilterIcon({ icon, active }: { icon: "snacks" | "ready" | "pantry" | "breads"; active: boolean }) {
  const stroke = active ? "#fff" : "#999";
  if (icon === "breads") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
        <ellipse cx="12" cy="14" rx="8" ry="5" />
        <path d="M4 14c0-4 3.5-7 8-7s8 3 8 7" />
      </svg>
    );
  }
  if (icon === "snacks") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
        <circle cx="12" cy="12" r="7" />
        <path d="M9 12h6M12 9v6" />
      </svg>
    );
  }
  if (icon === "ready") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
        <path d="M4 10h16v8H4zM8 10V7h8v3M7 14h2M15 14h2" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5">
      <path d="M8 4h8l1 4H7L8 4zM7 8h10v12H7z" />
    </svg>
  );
}

function FeaturedSection() {
  const [filter, setFilter] = useState<string>("breads");
  const list = v5Featured.filter((p) => p.category === filter).slice(0, 8);

  return (
    <section className="bg-white px-5 py-14 md:px-10 md:py-18 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-lg" style={{ color: GREEN }}>
              Our Products
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#2c2c2c] md:text-4xl">
              Featured Item.
            </h2>
          </div>

          <ul className="flex flex-wrap gap-2.5" role="tablist" aria-label="Product categories">
            {v5FeaturedFilters.map((f) => {
              const active = filter === f.slug;
              return (
                <li key={f.slug}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.slug)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-body text-sm capitalize transition-colors ${
                      active
                        ? "border-transparent text-white"
                        : "border-[#ddd] bg-white text-[#888] hover:border-[#7a9e3d] hover:text-[#7a9e3d]"
                    }`}
                    style={active ? { background: GREEN } : undefined}
                  >
                    <FilterIcon icon={f.icon} active={active} />
                    {f.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <ul className="mt-10 grid grid-cols-2 border-t border-l border-[#ebebeb] lg:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug} className="min-w-0 border-b border-r border-[#ebebeb]">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function V5Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "bg-[#1a1a1a]/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[5.75rem] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-8">
        {/* Logo left — circular seal */}
        <Link href="/v5" className="relative z-10 shrink-0" aria-label="KERA Foods">
          <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-2 border-[#7a9e3d] bg-[#1a1a1a]/75 p-2 md:h-[5rem] md:w-[5rem]">
            <BrandLogo className="!h-6 md:!h-7" priority />
          </div>
        </Link>

        {/* Center nav */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {v5Nav.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3.5 py-1.5 font-body text-[0.8rem] tracking-wide text-white transition-colors hover:text-[#7a9e3d] ${
                i === 0 ? "bg-[#3d4f22]/90" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right utilities */}
        <div className="flex items-center gap-4 text-white md:gap-5">
          <Link href="/products" aria-label="Search" className="hidden sm:block opacity-90 hover:opacity-100">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </Link>
          <Link href="/partnership" aria-label="Settings" className="hidden sm:block opacity-90 hover:opacity-100">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </Link>
          <Link href="/partnership" className="hidden items-center gap-2 sm:flex">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-[2px]"
              style={{ background: GREEN }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                <path d="M4 8h12l3 4v4H4V8z" />
                <circle cx="8" cy="18" r="1.4" />
                <circle cx="16" cy="18" r="1.4" />
              </svg>
            </span>
            <span className="font-display text-sm">
              <span className="text-white">My Cart </span>
              <span style={{ color: GREEN }}>Enquire</span>
            </span>
          </Link>
          <button
            type="button"
            className="text-white lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-6 flex-col gap-1.5">
              <span className="h-0.5 w-full bg-current" />
              <span className="h-0.5 w-full bg-current" />
              <span className="h-0.5 w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-white/10 bg-[#1a1a1a] px-5 py-5 lg:hidden">
          <ul className="space-y-3">
            {v5Nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body text-sm text-white"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

export function V5Page() {
  const [slide, setSlide] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((i) => (i + 1) % v5HeroSlides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const current = v5HeroSlides[slide];

  function onSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <div className="bg-white text-[#333]">
      {/* —— Hero —— */}
      <section className="relative min-h-[100svh] overflow-hidden bg-[#111]">
        {v5HeroSlides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === slide ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== slide}
          >
            <Image src={s.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-5 pb-28 pt-32 md:px-10 lg:px-14">
          <div className="max-w-lg text-white">
            <h1 className="font-display text-5xl font-bold leading-[1.05] md:text-6xl lg:text-[4.5rem]">
              <span className="block">{current.titleLine1}</span>
              <span className="block">{current.titleLine2}</span>
            </h1>
            <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-white/85 md:text-[0.95rem]">
              {current.body}
            </p>
            <Link
              href={current.cta.href}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white px-7 py-3 font-body text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#1a1a1a]"
            >
              {current.cta.label}
              <span aria-hidden>›</span>
            </Link>
          </div>

          {/* Vertical slide numbers like Colora */}
          <div className="absolute bottom-12 left-5 flex flex-col gap-3 md:left-10 lg:left-14">
            {v5HeroSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlide(i)}
                className="text-left"
                aria-label={`Go to slide ${s.id}`}
              >
                <span
                  className={`font-display text-xl font-semibold ${
                    i === slide ? "text-[#7a9e3d]" : "text-white/45"
                  }`}
                >
                  {s.id}
                </span>
                {i === slide ? (
                  <span className="mt-1 block h-0.5 w-8" style={{ background: GREEN }} />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* —— Our Story: text LEFT, image RIGHT —— */}
      <section className="relative overflow-hidden bg-[#f4f1eb]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 60V0h60' fill='none' stroke='%23000' stroke-width='.5'/%3E%3C/svg%3E\")",
          }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-14 md:px-10 md:py-24 lg:px-14">
          <div className="order-2 md:order-1">
            <p className="font-display text-xl" style={{ color: GREEN }}>
              {v5Story.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold text-[#2c2c2c] md:text-5xl">
              {v5Story.title}
            </h2>
            <p className="mt-5 font-body text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#8a9a6a]">
              {v5Story.headline}
            </p>
            <p className="mt-5 max-w-md font-display text-[0.95rem] leading-relaxed text-[#555]">
              {v5Story.body}
            </p>
            <ul className="mt-6 space-y-3">
              {v5Story.points.map((point) => (
                <li key={point} className="flex items-start gap-3 font-display text-sm text-[#444]">
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[0.6rem] text-white"
                    style={{ background: GREEN }}
                  >
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href={v5Story.cta.href}
              className="mt-8 inline-flex items-center gap-1 font-display text-base"
              style={{ color: GREEN }}
            >
              {v5Story.cta.label} <span aria-hidden>›</span>
            </Link>
          </div>

          <div className="relative order-1 md:order-2">
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image src={v5Story.image} alt="" fill sizes="50vw" className="object-cover" />
            </div>
            <div className="absolute -left-2 top-6 z-10 flex h-32 w-32 items-center justify-center rounded-full bg-white p-3 text-center shadow-md md:-left-6 md:h-40 md:w-40">
              <div>
                <p className="font-body text-[0.5rem] uppercase tracking-[0.12em] text-[#7a9e3d] md:text-[0.55rem]">
                  {v5Story.badgeTop}
                </p>
                <p className="mt-1 font-display text-lg font-bold italic text-[#2c2c2c] md:text-xl">
                  {v5Story.badgeCenter}
                </p>
                <p className="mt-1 font-body text-[0.5rem] uppercase tracking-[0.12em] text-[#666] md:text-[0.55rem]">
                  {v5Story.badgeBottom}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* —— Trending: orange promo LEFT + 3 products —— */}
      <section className="bg-white px-5 py-14 md:px-10 md:py-18 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-center font-display text-lg" style={{ color: GREEN }}>
            Our Products
          </p>
          <h2 className="mt-1 text-center font-display text-3xl font-bold text-[#2c2c2c] md:text-4xl">
            Trending Item.
          </h2>

          <div className="mt-12 grid gap-0 lg:grid-cols-[minmax(220px,280px)_1fr]">
            <Link
              href={v5TrendingPromo.href}
              className="relative flex min-h-[22rem] flex-col items-center justify-end overflow-hidden px-6 pb-8 pt-10 text-center"
              style={{ background: v5TrendingPromo.bg }}
            >
              <p className="relative z-10 font-[family-name:var(--font-great-vibes)] text-5xl text-white md:text-6xl">
                {v5TrendingPromo.script}
              </p>
              <div className="relative z-10 mt-4 h-48 w-full max-w-[200px]">
                <Image
                  src={v5TrendingPromo.image}
                  alt=""
                  fill
                  sizes="200px"
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </Link>

            <ul className="grid border border-[#ebebeb] sm:grid-cols-3">
              {v5Trending.map((p, i) => (
                <li
                  key={p.slug}
                  className={`min-w-0 ${i < v5Trending.length - 1 ? "sm:border-r sm:border-[#ebebeb]" : ""}`}
                >
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* —— Services: dark photo + circular icons —— */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <Image src={v5Services.background} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/70" />
        <ul className="relative z-10 mx-auto grid max-w-[1100px] gap-10 px-5 md:grid-cols-3 md:gap-6 md:px-8">
          {v5Services.items.map((s) => (
            <li key={s.title} className="flex flex-col items-center text-center text-white">
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/80 border-double outline outline-1 outline-offset-4 outline-white/50">
                <ServiceIcon icon={s.icon} />
                <h3 className="mt-2 font-display text-base font-bold leading-tight">{s.title}</h3>
                <p className="mt-1 px-3 font-display text-[0.7rem] leading-snug text-white/75">{s.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* —— Featured: filter pills + 4×2 grid (Colora) —— */}
      <FeaturedSection />

      {/* —— Testimonial | Blog split —— */}
      <section className="grid lg:grid-cols-2">
        <div className="relative flex min-h-[28rem] items-center justify-center overflow-hidden px-6 py-16 md:px-12">
          <Image src={v5Testimonial.bg} alt="" fill sizes="50vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative z-10 mx-auto max-w-md border border-dashed border-white/50 px-8 py-10 text-center text-white">
            <p className="font-[family-name:var(--font-great-vibes)] text-4xl text-white/80">“</p>
            <blockquote className="mt-2 font-display text-base leading-relaxed md:text-lg">
              {v5Testimonial.quote}
            </blockquote>
            <div className="mt-6 flex flex-col items-center">
              <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#c4a35a]">
                <Image src={v5Testimonial.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <p className="mt-3 font-display text-sm font-semibold">{v5Testimonial.name}</p>
              <p className="font-body text-xs text-white/60">{v5Testimonial.role}</p>
            </div>
            <div className="mt-5 flex justify-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: GREEN }} />
              <span className="h-2 w-2 rounded-full bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-white/40" />
            </div>
          </div>
        </div>

        <div className="bg-[#f0eee9] px-6 py-14 md:px-12 md:py-16">
          <h2 className="text-center font-display text-3xl font-bold text-[#2c2c2c]">{v5Blog.title}</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {v5Blog.posts.map((post) => (
              <li key={post.title}>
                <article>
                  <h3 className="font-display text-base font-bold text-[#2c2c2c]">
                    <Link href={post.href} className="hover:text-[#7a9e3d]">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-1 font-body text-xs text-[#888]">
                    By <span style={{ color: GREEN }}>Admin</span>
                    <span className="mx-1.5">·</span>
                    on {post.date}
                  </p>
                  <Link href={post.href} className="relative mt-4 block aspect-[16/10] overflow-hidden">
                    <Image src={post.image} alt="" fill sizes="300px" className="object-cover" />
                  </Link>
                  <p className="mt-3 font-display text-sm leading-relaxed text-[#666]">{post.excerpt}</p>
                  <Link
                    href={post.href}
                    className="mt-4 inline-flex bg-[#3a3a3a] px-5 py-2 font-body text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#7a9e3d]"
                  >
                    Read More
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* —— Newsletter —— */}
      <section className="px-5 py-12 md:px-10" style={{ background: GREEN }}>
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-5 text-center text-white md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="font-display text-2xl font-bold">{v5Newsletter.title}</h2>
            <p className="mt-1 font-body text-sm text-white/85">{v5Newsletter.body}</p>
          </div>
          <form onSubmit={onSubscribe} className="flex w-full max-w-md">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email here"
              className="min-w-0 flex-1 bg-white px-4 py-3 font-body text-sm text-[#333] outline-none"
            />
            <button
              type="submit"
              className="bg-[#1a1a1a] px-5 py-3 font-body text-xs font-semibold uppercase tracking-wider text-white hover:bg-black"
            >
              Subscribe!
            </button>
          </form>
        </div>
        {subscribed ? (
          <p className="mx-auto mt-3 max-w-[1400px] text-center text-sm text-white/90 md:text-left">
            Thanks — you’re on the list.
          </p>
        ) : null}
      </section>
    </div>
  );
}

export function V5Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-2 md:px-10 lg:grid-cols-4 lg:px-14">
        <div>
          <h3 className="font-display text-lg font-semibold">About Us</h3>
          <p className="mt-4 font-body text-sm leading-relaxed text-white/55">
            KERA Foods brings authentic Kerala flavours to Europe—quality ingredients, traditional recipes
            and the comfort of home cooking.
          </p>
          <ul className="mt-5 space-y-2 font-body text-sm text-white/55">
            <li>Address: {v5Contact.address}</li>
            <li>
              Phone:{" "}
              <a href={v5Contact.phoneHref} className="hover:text-[#7a9e3d]">
                {v5Contact.phone}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${v5Contact.email}`} className="hover:text-[#7a9e3d]">
                {v5Contact.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 font-body text-sm text-white/55">
            {v5Nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-[#7a9e3d]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">Other Homes</h3>
          <ul className="mt-4 space-y-2 font-body text-sm text-white/55">
            <li>
              <Link href="/" className="hover:text-[#7a9e3d]">
                Classic
              </Link>
            </li>
            <li>
              <Link href="/v4" className="hover:text-[#7a9e3d]">
                Restaurant
              </Link>
            </li>
            <li>
              <Link href="/partnership" className="hover:text-[#7a9e3d]">
                Partnership
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">Partner</h3>
          <p className="mt-4 font-body text-sm text-white/55">
            Retailers and distributors—talk to us about stocking KERA.
          </p>
          <Link
            href="/partnership"
            className="mt-5 inline-flex px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-wider text-white"
            style={{ background: GREEN }}
          >
            Become a Partner
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center font-body text-xs text-white/40">
        Copyright © {new Date().getFullYear()} KERA Foods. All Rights Reserved
      </div>
    </footer>
  );
}
