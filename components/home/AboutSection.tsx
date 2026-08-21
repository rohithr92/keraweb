import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { aboutHome } from "@/lib/content";

export function AboutSection() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div className="relative order-2 md:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] soft-shadow md:rounded-[2.5rem]">
            <Image
              src={aboutHome.image.src}
              alt={aboutHome.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-2 flex h-28 w-28 items-center justify-center rounded-full bg-green text-center text-white soft-shadow md:-right-6 md:h-32 md:w-32">
            <p className="max-w-[5.5rem] font-display text-sm leading-snug md:text-base">
              {aboutHome.badge}
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
            {aboutHome.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl lg:text-5xl">
            {aboutHome.headline}
          </h2>
          <p className="mt-5 max-w-md font-body text-base leading-relaxed text-ink-muted md:text-lg">
            {aboutHome.body}
          </p>
          <Button href={aboutHome.cta.href} variant="primary" className="mt-8">
            {aboutHome.cta.label}
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
