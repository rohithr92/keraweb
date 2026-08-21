import { v2Presence } from "@/lib/content-v2";

export function V2Presence() {
  return (
    <section className="bg-green-deep py-16 text-white md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-center font-display text-3xl text-gold-soft md:text-4xl">
          {v2Presence.headline}
        </h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {v2Presence.items.map((item, i) => (
            <li key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="font-body text-xs tracking-[0.16em] text-gold-soft">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
              <p className="mt-2 font-body text-sm text-white/70">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
