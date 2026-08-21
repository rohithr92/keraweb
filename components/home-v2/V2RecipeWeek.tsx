import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { v2Recipe } from "@/lib/content-v2";

export function V2RecipeWeek() {
  return (
    <section className="bg-cream-deep py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-earth">
          {v2Recipe.eyebrow}
        </p>
        <div className="mt-6 grid overflow-hidden rounded-[2rem] bg-white soft-shadow-sm md:grid-cols-2">
          <div className="relative min-h-[240px] md:min-h-full">
            <Image
              src={v2Recipe.image.src}
              alt={v2Recipe.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-coral px-3 py-1 font-body text-[0.65rem] font-semibold uppercase tracking-wide text-white">
              This week
            </span>
          </div>
          <div className="flex flex-col justify-center p-8 md:p-10">
            <h2 className="font-display text-3xl text-ink md:text-4xl">{v2Recipe.title}</h2>
            <p className="mt-3 font-body text-base text-ink-muted">{v2Recipe.body}</p>
            <p className="mt-4 font-body text-sm font-medium text-green">{v2Recipe.meta}</p>
            <Button href={v2Recipe.cta.href} variant="secondary" className="mt-6 self-start">
              {v2Recipe.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
