"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/Button";
import { v2Nav, v2TopBar } from "@/lib/content-v2";

export function V2Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-50">
      <div className="hidden border-b border-line bg-green-deep text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-5 py-2 md:px-8">
          {v2TopBar.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[0.7rem] uppercase tracking-[0.12em] text-white/75 transition-colors hover:text-gold-soft"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/" className="font-body text-[0.7rem] uppercase tracking-[0.12em] text-gold-soft">
            Classic home
          </Link>
        </div>
      </div>

      <header
        className={`border-b border-line transition-colors ${
          scrolled ? "nav-glass bg-cream/95 soft-shadow-sm" : "bg-cream"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-[4.25rem] md:px-8">
          <Link href="/v2" aria-label="KERA Foods home v2" onClick={() => setOpen(false)}>
            <BrandLogo priority className="!h-8" />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {v2Nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm text-ink-muted transition-colors hover:text-green"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="/products" variant="primary" className="!py-2.5">
              Order Now
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="v2-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className={`h-0.5 w-full rounded-full bg-ink ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-ink ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-ink ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {open ? (
          <nav id="v2-mobile-nav" className="border-t border-line bg-cream px-5 py-5 lg:hidden">
            <ul className="flex flex-col gap-3">
              {v2Nav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-body text-base text-ink" onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/products" variant="primary" className="mt-5 w-full" onClick={() => setOpen(false)}>
              Order Now
            </Button>
          </nav>
        ) : null}
      </header>
    </div>
  );
}
