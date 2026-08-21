import { Button } from "@/components/ui/Button";
import { v2WhereToBuy } from "@/lib/content-v2";

export function V2WhereToBuy() {
  return (
    <section className="bg-cream-deep py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">{v2WhereToBuy.headline}</h2>
            <p className="mt-2 max-w-xl font-body text-sm text-ink-muted md:text-base">
              {v2WhereToBuy.body}
            </p>
          </div>
          <Button href={v2WhereToBuy.cta.href} variant="primary">
            {v2WhereToBuy.cta.label}
          </Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3">
          {v2WhereToBuy.channels.map((channel) => (
            <li
              key={channel}
              className="rounded-full border border-line bg-white px-4 py-2 font-body text-sm font-medium text-green"
            >
              {channel}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
