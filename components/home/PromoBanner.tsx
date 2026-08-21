import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { promo } from "@/lib/content";

export function PromoBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[420px] md:min-h-[480px]">
        <Image
          src={promo.image.src}
          alt={promo.image.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-green-deep/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-deep/90 via-green-deep/55 to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[420px] max-w-7xl items-center px-5 py-16 md:min-h-[480px] md:px-8">
          <div className="max-w-lg text-white">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
              Special selection
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{promo.headline}</h2>
            <p className="mt-4 font-body text-base leading-relaxed text-white/80 md:text-lg">
              {promo.support}
            </p>
            <Button href={promo.cta.href} variant="coral" className="mt-8">
              {promo.cta.label}
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
