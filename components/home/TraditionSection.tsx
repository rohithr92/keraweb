import Image from "next/image";
import { tradition } from "@/lib/content";

export function TraditionSection() {
  return (
    <section className="overflow-hidden bg-cream-deep py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="md:col-span-5 lg:col-span-4">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
            {tradition.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">{tradition.headline}</h2>
          <p className="mt-5 font-body text-base leading-relaxed text-ink-muted md:text-lg">
            {tradition.body}
          </p>
          <div className="mt-8 h-px w-24 bg-gold" aria-hidden />
        </div>

        <div className="relative md:col-span-7 lg:col-span-8">
          <div
            className="organic-blob pointer-events-none absolute -right-10 -top-8 h-40 w-40 bg-green/10"
            aria-hidden
          />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] soft-shadow md:rounded-[2.5rem]">
            <Image
              src={tradition.image.src}
              alt={tradition.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 65vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
