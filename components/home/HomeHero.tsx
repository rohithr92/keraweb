import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { hero } from "@/lib/content";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-cream grain">
      <div
        className="organic-blob pointer-events-none absolute -left-24 top-24 h-64 w-64 bg-green/10 md:h-80 md:w-80"
        aria-hidden
      />
      <div
        className="organic-blob-alt pointer-events-none absolute -right-16 bottom-10 h-48 w-48 bg-gold/20 md:h-64 md:w-64"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-12 md:gap-8 md:px-8 md:py-20 lg:py-24">
        <div className="md:col-span-5 lg:col-span-5">
          <p className="reveal font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
            KERA Foods
          </p>
          <h1 className="reveal reveal-delay-1 mt-4 font-display text-4xl leading-[1.1] text-ink text-balance sm:text-5xl lg:text-[3.5rem]">
            {hero.headline}
          </h1>
          <p className="reveal reveal-delay-2 mt-5 max-w-md font-body text-base leading-relaxed text-ink-muted md:text-lg">
            {hero.support}
          </p>
          <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="relative md:col-span-7 lg:col-span-7">
          <div className="organic-blob absolute -left-6 top-8 hidden h-28 w-28 bg-sand md:block" aria-hidden />
          <div className="relative ml-auto aspect-[5/4] max-w-2xl overflow-hidden rounded-[2rem] soft-shadow md:rounded-[2.5rem] lg:aspect-[16/11]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
              className="hero-kenburns object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-3 soft-shadow-sm md:left-8 md:px-5 md:py-4">
            <p className="font-display text-lg text-green">Traditional recipes</p>
            <p className="font-body text-xs text-ink-muted">Prepared with care for modern kitchens</p>
          </div>
        </div>
      </div>
    </section>
  );
}
