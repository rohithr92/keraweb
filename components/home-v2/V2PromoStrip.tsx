import Link from "next/link";
import { v2Promo } from "@/lib/content-v2";

export function V2PromoStrip() {
  return (
    <section className="bg-green text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-body text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
            {v2Promo.label}
          </p>
          <p className="mt-1 font-display text-xl md:text-2xl">
            {v2Promo.headline}{" "}
            <span className="font-body text-base font-normal text-white/75">— {v2Promo.body}</span>
          </p>
        </div>
        <Link
          href={v2Promo.cta.href}
          className="shrink-0 font-body text-sm font-semibold text-gold-soft underline-offset-4 hover:underline"
        >
          {v2Promo.cta.label}
        </Link>
      </div>
    </section>
  );
}
