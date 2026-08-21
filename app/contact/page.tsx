import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <section className="bg-cream pt-16 pb-20 md:pt-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
          Contact
        </p>
        <h1 className="mt-3 max-w-xl font-display text-4xl text-ink md:text-5xl">
          We would love to hear from you
        </h1>
        <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-ink-muted md:text-lg">
          Questions about products, partnership or stocking KERA—reach our Dublin team.
        </p>

        <div className="mt-12 grid gap-10 rounded-[2rem] bg-white p-8 soft-shadow-sm md:grid-cols-2 md:p-10">
          <address className="space-y-2 font-body text-sm not-italic leading-relaxed text-ink md:text-base">
            {site.address.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-4">
              <a href={`mailto:${site.email}`} className="font-semibold text-green hover:text-green-deep">
                {site.email}
              </a>
            </p>
            <p>
              <a href={site.phoneHref} className="font-semibold text-green hover:text-green-deep">
                {site.phone}
              </a>
            </p>
          </address>

          <div className="space-y-4">
            <p className="font-body text-sm text-ink-muted">Ready to explore the range?</p>
            <Button href="/products" variant="primary">
              Shop Now
            </Button>
            <p className="font-body text-sm text-ink-muted">
              Or{" "}
              <Link href="/partnership" className="font-semibold text-green hover:text-green-deep">
                become a partner
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
