import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { finalCta } from "@/lib/content";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0">
        <Image
          src={finalCta.image.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-cream/92" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-display text-3xl text-ink md:text-5xl">{finalCta.headline}</h2>
        <p className="mx-auto mt-4 max-w-lg font-body text-base leading-relaxed text-ink-muted md:text-lg">
          {finalCta.support}
        </p>
        <Button href={finalCta.cta.href} variant="primary" className="mt-8">
          {finalCta.cta.label}
          <Icon name="arrow" className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
