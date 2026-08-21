import { v2Difference } from "@/lib/content-v2";

export function V2Difference() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl text-ink md:text-4xl">{v2Difference.headline}</h2>
          <p className="mt-2 font-body text-base text-ink-muted">{v2Difference.subhead}</p>
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {v2Difference.items.map((item, i) => (
            <li key={item.title} className="border-t border-line pt-6">
              <p className="font-body text-xs tracking-[0.16em] text-gold-deep">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
