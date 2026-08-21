import { v2Stories } from "@/lib/content-v2";

export function V2Stories() {
  return (
    <section className="bg-cream-deep py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="font-display text-3xl text-ink md:text-4xl">{v2Stories.headline}</h2>
        <p className="mt-2 max-w-xl font-body text-sm text-ink-muted">{v2Stories.subhead}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {v2Stories.items.map((item) => (
            <li key={item.name + item.place} className="rounded-[1.5rem] bg-white p-6 soft-shadow-sm">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-earth">
                {item.product}
              </p>
              <p className="mt-4 font-display text-xl leading-snug text-ink">“{item.quote}”</p>
              <p className="mt-6 font-body text-sm font-semibold text-green">{item.name}</p>
              <p className="font-body text-sm text-ink-muted">{item.place}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
