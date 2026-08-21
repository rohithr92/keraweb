"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { v3Hero, v3Ingredients } from "@/lib/content-v3";

const SIZE: Record<string, string> = {
  xs: "h-12 w-12 md:h-14 md:w-14",
  sm: "h-16 w-16 md:h-20 md:w-20",
  md: "h-20 w-20 md:h-28 md:w-28",
  lg: "h-24 w-24 md:h-32 md:w-32",
};

export function V3HeroTray() {
  const stageRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const layers = [...stage.querySelectorAll<HTMLElement>("[data-parallax]")];
    const product = productRef.current;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      for (const el of layers) {
        const depth = Number(el.dataset.parallax || 20);
        el.style.transform = `translate3d(${currentX * depth}px, ${currentY * depth}px, 0)`;
      }

      if (product) {
        const tiltY = currentX * 6;
        const tiltX = -currentY * 5;
        product.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(${currentX * 8}px, ${currentY * 8}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="fresh"
      ref={stageRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#f7f3eb] text-green-deep"
    >
      {/* soft atmosphere */}
      <div
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-green/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2 md:gap-8 md:px-8 md:pb-20 md:pt-32">
        {/* Copy */}
        <div className="relative z-20 max-w-xl">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            {v3Hero.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-green-deep sm:text-5xl lg:text-[3.75rem]">
            <span className="block">{v3Hero.headlineLine1}</span>
            <span className="mt-1 block text-green">{v3Hero.headlineLine2}</span>
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-ink-muted md:text-lg">
            {v3Hero.support}
          </p>
          <Link
            href={v3Hero.primaryCta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-green px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-white shadow-[0_12px_30px_-12px_rgba(26,77,62,0.55)] transition-colors hover:bg-green-deep"
          >
            {v3Hero.primaryCta.label}
            <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Floating composition */}
        <div className="relative z-10 mx-auto aspect-square w-full max-w-[34rem] md:max-w-none">
          {/* depth plate */}
          <div
            className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-gold/20 via-cream to-green/10 blur-[2px]"
            aria-hidden
          />

          {/* Main product */}
          <div
            ref={productRef}
            className="absolute left-1/2 top-1/2 z-20 w-[58%] max-w-[280px] -translate-x-1/2 -translate-y-1/2 will-change-transform md:w-[55%] md:max-w-[320px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-28px_rgba(26,77,62,0.45)] ring-1 ring-green/10">
              <Image
                src={v3Hero.product.src}
                alt={v3Hero.product.alt}
                fill
                priority
                sizes="(max-width: 768px) 70vw, 320px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-green-deep/85 to-transparent px-4 pb-4 pt-16">
                <p className="font-display text-lg text-white">{v3Hero.product.label}</p>
                <p className="font-body text-[0.65rem] uppercase tracking-[0.16em] text-gold-soft">
                  Signature product
                </p>
              </div>
            </div>
          </div>

          {/* Floating ingredients */}
          {v3Ingredients.map((item) => (
            <div
              key={item.id}
              data-parallax={item.depth}
              className={`absolute z-30 will-change-transform ${item.pos} ${
                item.mobile ? "" : "hidden md:block"
              }`}
            >
              <div
                className="kera-float-inner"
                style={
                  {
                    "--float-duration": `${item.duration}s`,
                    "--float-delay": `${item.delay}s`,
                    "--float-x": `${(item.rotate > 0 ? 1 : -1) * 8}px`,
                    "--float-y": `${-10 - (item.depth % 10)}px`,
                  } as CSSProperties
                }
              >
                <div
                  className={`kera-float-spin ${SIZE[item.size]} overflow-hidden rounded-full shadow-[0_14px_30px_-12px_rgba(28,26,23,0.35)] ring-2 ring-white/80`}
                  style={
                    {
                      "--float-duration": `${item.duration}s`,
                      "--spin-duration": `${item.duration + 4}s`,
                      "--float-delay": `${item.delay}s`,
                      "--float-rot": `${item.rotate}deg`,
                    } as CSSProperties
                  }
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* subtle gold accent dots */}
          <span
            className="absolute left-[46%] top-[10%] hidden h-2 w-2 rounded-full bg-gold/70 md:block"
            aria-hidden
          />
          <span
            className="absolute bottom-[14%] left-[52%] hidden h-1.5 w-1.5 rounded-full bg-green/40 md:block"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}

export function V3Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-green/10 bg-[#f7f3eb]/85 text-green-deep backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-[4.25rem] md:px-8">
        <Link href="/v3" aria-label="KERA Foods home v3">
          <BrandLogo className="!h-7 md:!h-8" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {[
            { href: "/about", label: "About" },
            { href: "/products", label: "Products" },
            { href: "/story", label: "Our Story" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm text-ink-muted transition-colors hover:text-green"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/" className="hidden font-body text-xs text-ink-muted/70 hover:text-green sm:inline">
            Classic
          </Link>
          <Link href="/v2" className="hidden font-body text-xs text-ink-muted/70 hover:text-green sm:inline">
            D2C
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-green px-4 py-2.5 font-body text-xs font-semibold tracking-wide text-white hover:bg-green-deep"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </header>
  );
}
