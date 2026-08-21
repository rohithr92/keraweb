import { Button } from "@/components/ui/Button";
import { v2Order } from "@/lib/content-v2";

export function V2Order() {
  return (
    <section className="bg-green py-16 text-white md:py-20">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-display text-3xl md:text-4xl">{v2Order.headline}</h2>
        <p className="mx-auto mt-4 max-w-xl font-body text-base text-white/75">{v2Order.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {v2Order.ctas.map((cta, i) => (
            <Button
              key={cta.href}
              href={cta.href}
              variant={i === 0 ? "onDark" : "onDarkOutline"}
            >
              {cta.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
