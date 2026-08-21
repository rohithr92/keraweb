import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";
import { v2Kitchen } from "@/lib/content-v2";

export function V2Kitchen() {
  const [a, b] = v2Kitchen.headline.split("\n");

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] soft-shadow">
          <Image
            src={v2Kitchen.image.src}
            alt={v2Kitchen.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-earth">
            {v2Kitchen.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink md:text-5xl">
            {a}
            <br />
            {b}
          </h2>
          <p className="mt-4 max-w-md font-body text-base text-ink-muted">{v2Kitchen.body}</p>
          <Button href={v2Kitchen.cta.href} variant="ghost" className="mt-6 !px-0">
            {v2Kitchen.cta.label}
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
