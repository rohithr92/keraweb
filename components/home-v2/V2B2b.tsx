import { Button } from "@/components/ui/Button";
import { v2B2b } from "@/lib/content-v2";

export function V2B2b() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{v2B2b.headline}</h2>
            <p className="mt-3 max-w-xl font-body text-base text-ink-muted">{v2B2b.body}</p>
          </div>
          <Button href={v2B2b.cta.href} variant="primary">
            {v2B2b.cta.label}
          </Button>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {v2B2b.types.map((type) => (
            <li
              key={type}
              className="rounded-2xl border border-line bg-white px-4 py-5 text-center font-body text-sm font-semibold text-green soft-shadow-sm"
            >
              {type}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
