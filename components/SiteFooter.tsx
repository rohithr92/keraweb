"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { footer, site } from "@/lib/content";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onNewsletter(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  }

  return (
    <footer className="bg-green-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="KERA Foods home">
            <BrandLogo className="!h-9" />
          </Link>
          <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-white/70">
            {footer.brandStatement}
          </p>
          <div className="mt-6 flex gap-3">
            {["Facebook", "Instagram", "LinkedIn"].map((label) => (
              <span
                key={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 font-body text-[0.65rem] text-white/50"
                title={`${label} — link coming soon`}
              >
                {label.slice(0, 2)}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:col-span-4">
          <FooterCol title="Explore" links={footer.nav} />
          <FooterCol title="Products" links={footer.products} />
        </div>

        <div className="lg:col-span-4">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
            Contact
          </p>
          <address className="mt-4 space-y-1 font-body text-sm not-italic text-white/70">
            {site.address.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <p className="mt-4 font-body text-sm">
            <a href={`mailto:${site.email}`} className="hover:text-gold-soft">
              {site.email}
            </a>
          </p>
          <p className="mt-1 font-body text-sm">
            <a href={site.phoneHref} className="hover:text-gold-soft">
              {site.phone}
            </a>
          </p>

          <p className="mt-8 font-body text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
            Newsletter
          </p>
          {done ? (
            <p className="mt-3 font-body text-sm text-white/80">Thanks — we will be in touch.</p>
          ) : (
            <form onSubmit={onNewsletter} className="mt-3 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-body text-sm text-white outline-none placeholder:text-white/40 focus:border-gold"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-gold px-4 py-2.5 font-body text-sm font-semibold text-green-deep hover:bg-gold-soft"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 font-body text-xs text-white/45 md:flex-row md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {site.fullName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-gold-soft">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-gold-soft">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
        {title}
      </p>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="font-body text-sm text-white/70 hover:text-gold-soft">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
