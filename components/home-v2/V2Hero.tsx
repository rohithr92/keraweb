import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { v2Hero } from "@/lib/content-v2";

export function V2Hero() {
  const [line1, line2] = v2Hero.headline.split("\n");

  return (
    <section className="overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-12 md:px-8 md:py-16 lg:py-20">
        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-earth">
            {v2Hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            {line1}
            <br />
            {line2}
          </h1>
          <p className="mt-5 max-w-lg font-body text-base leading-relaxed text-ink-muted md:text-lg">
            {v2Hero.support}
          </p>
          <p className="mt-3 font-body text-sm font-medium text-green">{v2Hero.trustLine}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={v2Hero.primaryCta.href} variant="primary">
              {v2Hero.primaryCta.label}
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
            <Button href={v2Hero.secondaryCta.href} variant="secondary">
              {v2Hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] soft-shadow md:rounded-[2.5rem]">
            <Image
              src={v2Hero.image.src}
              alt={v2Hero.image.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-4 right-4 rounded-2xl bg-white p-4 soft-shadow-sm md:left-auto md:right-6 md:max-w-xs">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-earth">
              Signature
            </p>
            <p className="mt-1 font-display text-xl text-ink">KERA Porotta</p>
            <p className="mt-1 font-body text-xs text-ink-muted">Flaky. Layered. Ready to warm.</p>
          </div>
        </div>
      </div>

      <div className="border-y border-line bg-white">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 py-4 md:justify-between md:px-8">
          {v2Hero.badges.map((badge) => (
            <li
              key={badge}
              className="flex items-center gap-2 font-body text-xs font-medium uppercase tracking-[0.1em] text-ink-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
