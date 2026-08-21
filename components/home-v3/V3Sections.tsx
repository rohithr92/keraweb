import Image from "next/image";
import Link from "next/link";
import {
  v3Audiences,
  v3Flavours,
  v3Kitchen,
  v3Occasions,
  v3Partners,
  v3Source,
  v3Table,
  v3Testimonials,
} from "@/lib/content-v3";

export function V3Sections() {
  return (
    <div className="bg-black text-white">
      {/* Source */}
      <section id={v3Source.id} className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <p className="font-body text-xs uppercase tracking-[0.2em] text-coral">{v3Source.subhead}</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl md:text-6xl">{v3Source.headline}</h2>
        <p className="mt-5 max-w-xl font-body text-base text-white/60 md:text-lg">{v3Source.body}</p>
      </section>

      {/* Occasions carousel-like cards */}
      <section id={v3Occasions.id} className="border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="text-center font-body text-xs uppercase tracking-[0.2em] text-white/50">
            {v3Occasions.subhead}
          </p>
          <h2 className="mt-3 text-center font-display text-3xl md:text-5xl">{v3Occasions.headline}</h2>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {v3Occasions.items.map((item) => (
              <li
                key={item.title}
                className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.02] p-6"
              >
                <p className="font-body text-xs uppercase tracking-[0.16em] text-coral">{item.tag}</p>
                <h3 className="mt-2 font-display text-3xl">{item.title}</h3>
                <ul className="mt-8 space-y-4">
                  {item.meals.map((meal) => (
                    <li key={meal.when} className="border-t border-white/10 pt-3">
                      <p className="font-body text-[0.65rem] uppercase tracking-[0.14em] text-white/40">
                        {meal.when}
                      </p>
                      <p className="mt-1 font-body text-sm font-medium">{meal.name}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners */}
      <section id={v3Partners.id} className="border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-3xl md:text-4xl">{v3Partners.headline}</h2>
          <p className="mt-3 max-w-xl font-body text-white/60">{v3Partners.body}</p>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {v3Partners.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-2 font-body text-sm text-white/55">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Audiences */}
      <section id={v3Audiences.id} className="border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="max-w-3xl font-display text-3xl md:text-5xl">{v3Audiences.headline}</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {v3Audiences.items.map((item) => (
              <li key={item.title} className="group relative overflow-hidden rounded-[1.75rem]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-body text-xs uppercase tracking-[0.16em] text-coral">{item.title}</p>
                  <h3 className="mt-2 font-display text-2xl">{item.tagline}</h3>
                  <Link
                    href="/products"
                    className="mt-4 inline-flex font-body text-sm font-semibold text-white/80 hover:text-white"
                  >
                    View products →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Flavours / ingredients style */}
      <section id={v3Flavours.id} className="border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-white/45">{v3Flavours.eyebrow}</p>
          <div className="mt-6 space-y-4">
            {v3Flavours.titles.map((title) => (
              <h3 key={title} className="font-display text-3xl text-white/90 md:text-5xl">
                {title}
              </h3>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
            ].map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-3xl">
                <Image src={src} alt="" fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen */}
      <section id={v3Kitchen.id} className="border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:px-8">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-coral">{v3Kitchen.eyebrow}</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">{v3Kitchen.headline}</h2>
            <p className="mt-4 font-body text-base text-white/60">{v3Kitchen.body}</p>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
              alt="Kitchen preparation"
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/35">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/10 font-body text-sm backdrop-blur">
                Play
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-3xl md:text-4xl">What people say</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {v3Testimonials.map((t) => (
              <li key={t.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <p className="font-display text-xl leading-snug text-white/90">“{t.quote}”</p>
                <p className="mt-6 font-body text-sm font-semibold">{t.name}</p>
                <p className="font-body text-xs text-white/45">{t.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section id={v3Table.id} className="relative overflow-hidden border-t border-white/10 py-24 md:py-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1800&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-8">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-coral">{v3Table.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl">{v3Table.headline}</h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-base text-white/65">{v3Table.body}</p>
          <Link
            href={v3Table.cta.href}
            className="mt-8 inline-flex rounded-full bg-coral px-8 py-4 font-body text-sm font-semibold text-white hover:bg-coral/90"
          >
            {v3Table.cta.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
