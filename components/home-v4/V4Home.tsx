"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  v4About,
  v4Contact,
  v4Cta,
  v4Hero,
  v4Menu,
  v4Nav,
} from "@/lib/content-v4";

/** Gold diamond rule — Benoit signature divider */
function DiamondRule({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto flex max-w-[12rem] items-center gap-2 ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-[#c49a6c]/60" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#c49a6c]" />
      <span className="h-px flex-1 bg-[#c49a6c]/60" />
    </div>
  );
}

function MarbleTile({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-[linear-gradient(135deg,#1a2332_0%,#2a3548_40%,#c49a6c_55%,#1a2332_100%)] opacity-80 ${className}`}
      aria-hidden
    />
  );
}

/** Vertical wheat/leaf side ornament */
function SideOrnament({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`pointer-events-none absolute top-1/2 hidden h-64 w-10 -translate-y-1/2 text-[#c49a6c]/35 lg:block ${
        side === "left" ? "left-4" : "right-4"
      }`}
      viewBox="0 0 40 200"
      fill="none"
      aria-hidden
    >
      <path
        d="M20 8c0 20-12 28-12 48s12 28 12 48-12 28-12 48 12 28 12 40"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M20 30c8 6 14 4 18 0M20 70c-8 6-14 4-18 0M20 110c8 6 14 4 18 0M20 150c-8 6-14 4-18 0" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function V4Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[5.25rem] max-w-[90rem] items-center justify-between gap-4 px-5 md:px-10">
        <Link href="/v4" className="shrink-0" aria-label="KERA Foods">
          <BrandLogo className="!h-8 md:!h-9" />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 xl:flex" aria-label="Primary">
          {v4Nav.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative font-[family-name:var(--font-manrope)] text-[0.68rem] uppercase tracking-[0.2em] text-[#c49a6c] transition-colors hover:text-white"
            >
              {link.label}
              {i === 0 ? (
                <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-[#c49a6c]" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/v4/shop"
            className="text-[#c49a6c]/80 transition-colors hover:text-white"
            aria-label="Search products"
          >
            <SearchIcon />
          </Link>
          <Link
            href="/partnership"
            className="bg-[#c49a6c] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#0a0a0a] transition-colors hover:bg-[#d4ae82]"
          >
            Book a Partner
          </Link>
        </div>

        <button
          type="button"
          className="text-[#c49a6c] xl:hidden"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex w-6 flex-col gap-1.5">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
            <span className="h-px w-4 bg-current" />
          </span>
        </button>
      </div>

      {open ? (
        <nav className="border-t border-white/10 bg-[#0a0a0a] px-5 py-6 xl:hidden">
          <ul className="space-y-4">
            {v4Nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-[family-name:var(--font-manrope)] text-sm uppercase tracking-[0.18em] text-[#c49a6c]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/partnership"
                className="inline-block bg-[#c49a6c] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]"
                onClick={() => setOpen(false)}
              >
                Book a Partner
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

export function V4Page() {
  return (
    <div className="bg-[#0a0a0a] text-white">
      {/* —— Hero: asymmetric collage —— */}
      <section className="relative min-h-[100svh] overflow-hidden pt-[5.25rem]">
        {/* Left stack */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[38%] lg:block">
          <MarbleTile className="absolute left-[8%] top-[18%] h-28 w-28" />
          <div className="absolute left-[4%] top-[22%] h-[58%] w-[78%] overflow-hidden">
            <Image src={v4Hero.leftImage} alt="" fill sizes="40vw" className="object-cover" priority />
          </div>
          {/* Circular seal */}
          <div className="absolute bottom-[12%] left-[10%] z-10 flex h-36 w-36 items-center justify-center">
            <svg viewBox="0 0 160 160" className="h-full w-full text-[#c49a6c]">
              <circle cx="80" cy="80" r="74" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="80" cy="80" r="58" fill="none" stroke="currentColor" strokeWidth="0.75" />
              <defs>
                <path id="sealPath" d="M80,80 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
              </defs>
              <text fill="currentColor" fontSize="9" letterSpacing="2.5">
                <textPath href="#sealPath" startOffset="0%">
                  {v4Hero.seal.toUpperCase()}
                </textPath>
              </text>
              <g transform="translate(80,80)" fill="currentColor">
                <path d="M0,-10 C4,-4 8,-2 10,0 C8,2 4,4 0,10 C-4,4 -8,2 -10,0 C-8,-2 -4,-4 0,-10Z" />
              </g>
            </svg>
          </div>
        </div>

        {/* Right stack */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] lg:block">
          <MarbleTile className="absolute right-[10%] top-[14%] h-24 w-24" />
          <div className="absolute right-[6%] top-[20%] h-[62%] w-[72%] overflow-hidden">
            <Image src={v4Hero.rightImage} alt="" fill sizes="35vw" className="object-cover" />
          </div>
          <MarbleTile className="absolute bottom-[14%] right-[18%] h-20 w-20" />
        </div>

        {/* Center copy */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5.25rem)] max-w-xl flex-col items-center justify-center px-5 py-24 text-center md:px-8">
          <p className="font-[family-name:var(--font-great-vibes)] text-2xl text-[#c49a6c] md:text-[1.75rem]">
            {v4Hero.script}
          </p>
          <h1 className="mt-5 font-display text-[2.75rem] font-light leading-[1.1] tracking-tight text-white md:text-6xl lg:text-[4.25rem]">
            {v4Hero.title}
          </h1>
          <DiamondRule className="mt-7" />
          <p className="mt-7 max-w-md font-body text-sm leading-relaxed text-white/70 md:text-[0.95rem]">
            {v4Hero.body}
          </p>
          <Link
            href={v4Hero.cta.href}
            className="mt-9 inline-flex border border-[#c49a6c]/70 bg-transparent px-8 py-3.5 font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#c49a6c] transition-colors hover:border-[#c49a6c] hover:bg-[#c49a6c]/10 hover:text-white"
          >
            {v4Hero.cta.label}
          </Link>
        </div>

        {/* Mobile images strip */}
        <div className="relative z-10 grid grid-cols-2 gap-3 px-5 pb-16 lg:hidden">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image src={v4Hero.leftImage} alt="" fill sizes="50vw" className="object-cover" />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image src={v4Hero.rightImage} alt="" fill sizes="50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* —— About —— */}
      <section className="relative overflow-hidden px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[90rem] items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative ml-[18%] aspect-[16/10] overflow-hidden">
              <Image src={v4About.mainImage} alt="" fill sizes="50vw" className="object-cover" />
            </div>
            <div className="absolute -left-0 top-[12%] z-10 w-[42%] overflow-hidden shadow-2xl shadow-black/50">
              <div className="relative aspect-[3/4]">
                <Image src={v4About.overlayImage} alt="" fill sizes="25vw" className="object-cover" />
              </div>
            </div>
            <p className="absolute -bottom-2 left-[8%] z-20 font-[family-name:var(--font-great-vibes)] text-4xl text-[#c49a6c] md:text-5xl lg:text-6xl">
              {v4About.since}
            </p>
          </div>

          <div className="max-w-lg lg:pt-8">
            <p className="font-[family-name:var(--font-great-vibes)] text-2xl text-[#c49a6c]">
              {v4About.script}
            </p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight text-white md:text-5xl">
              {v4About.title}
            </h2>
            <DiamondRule className="mt-6 !mx-0" />
            <p className="mt-7 font-body text-sm leading-relaxed text-white/65 md:text-base">
              {v4About.body}
            </p>
            <p className="mt-6 font-display text-lg italic text-white/90 md:text-xl">
              “{v4About.quote}”
            </p>
            <Link
              href={v4About.cta.href}
              className="mt-9 inline-flex border border-[#c49a6c]/60 px-7 py-3 font-body text-[0.7rem] uppercase tracking-[0.18em] text-[#c49a6c] transition-colors hover:bg-[#c49a6c]/10 hover:text-white"
            >
              {v4About.cta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* —— Menu specials —— */}
      <section className="relative overflow-hidden px-5 py-20 md:px-10 md:py-28">
        <SideOrnament side="left" />
        <SideOrnament side="right" />

        <div className="mx-auto max-w-5xl text-center">
          <p className="font-[family-name:var(--font-great-vibes)] text-2xl text-[#c49a6c]">
            {v4Menu.script}
          </p>
          <h2 className="mt-3 font-display text-4xl font-light text-white md:text-5xl">{v4Menu.title}</h2>
          <DiamondRule className="mt-6" />
          <p className="mx-auto mt-5 max-w-md font-body text-sm text-white/55">{v4Menu.note}</p>
        </div>

        <ul className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {v4Menu.items.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="group block text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[16rem] overflow-hidden rounded-full border border-[#c49a6c]/25">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="250px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#c49a6c]/20" />
                </div>
                <h3 className="mt-6 font-display text-xl font-light text-white">{item.name}</h3>
                <p className="mt-2 font-body text-sm text-white/50">{item.desc}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <Link
            href="/v4/shop"
            className="inline-flex border border-[#c49a6c]/60 px-8 py-3.5 font-body text-[0.7rem] uppercase tracking-[0.18em] text-[#c49a6c] hover:bg-[#c49a6c]/10 hover:text-white"
          >
            View Full Menu
          </Link>
        </div>
      </section>

      {/* —— Partnership CTA —— */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <Image src={v4Cta.image} alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-[#0a0a0a]/75" />
        <div className="relative z-10 mx-auto max-w-2xl px-5 text-center">
          <p className="font-[family-name:var(--font-great-vibes)] text-2xl text-[#c49a6c]">
            {v4Cta.script}
          </p>
          <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">{v4Cta.title}</h2>
          <DiamondRule className="mt-6" />
          <p className="mx-auto mt-6 max-w-md font-body text-sm text-white/65">{v4Cta.body}</p>
          <Link
            href={v4Cta.cta.href}
            className="mt-9 inline-flex bg-[#c49a6c] px-8 py-3.5 font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#0a0a0a] hover:bg-[#d4ae82]"
          >
            {v4Cta.cta.label}
          </Link>
        </div>
      </section>

      {/* —— Contact strip —— */}
      <section className="border-t border-white/10 px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 text-center md:grid-cols-3 md:text-left">
          <div>
            <p className="font-[family-name:var(--font-great-vibes)] text-xl text-[#c49a6c]">Visit</p>
            <address className="mt-3 space-y-1 font-body text-sm not-italic text-white/60">
              {v4Contact.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>
          <div>
            <p className="font-[family-name:var(--font-great-vibes)] text-xl text-[#c49a6c]">Call</p>
            <a
              href={v4Contact.phoneHref}
              className="mt-3 block font-body text-sm text-white/80 hover:text-[#c49a6c]"
            >
              {v4Contact.phone}
            </a>
          </div>
          <div>
            <p className="font-[family-name:var(--font-great-vibes)] text-xl text-[#c49a6c]">Write</p>
            <a
              href={`mailto:${v4Contact.email}`}
              className="mt-3 block font-body text-sm text-white/80 hover:text-[#c49a6c]"
            >
              {v4Contact.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function V4Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] py-10 text-center">
      <p className="font-display text-lg font-light tracking-[0.2em] text-white">KERA</p>
      <div className="mt-5 flex flex-wrap justify-center gap-6 font-body text-[0.65rem] uppercase tracking-[0.18em] text-[#c49a6c]/70">
        <Link href="/" className="hover:text-[#c49a6c]">
          Classic
        </Link>
        <Link href="/v2" className="hover:text-[#c49a6c]">
          D2C
        </Link>
        <Link href="/v3" className="hover:text-[#c49a6c]">
          Lifestyle
        </Link>
        <Link href="/v4/shop" className="hover:text-[#c49a6c]">
          Shop
        </Link>
        <Link href="/contact" className="hover:text-[#c49a6c]">
          Contact
        </Link>
      </div>
      <p className="mt-6 font-body text-xs text-white/30">
        © {new Date().getFullYear()} KERA Foods
      </p>
    </footer>
  );
}
