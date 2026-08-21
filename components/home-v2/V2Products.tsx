import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { v2Products } from "@/lib/content-v2";

export function V2Products() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-earth">
              Our range
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink md:text-4xl">{v2Products.headline}</h2>
            <p className="mt-2 font-body text-base text-ink-muted">{v2Products.subhead}</p>
          </div>
          <Button href="/products" variant="secondary">
            View All Products
          </Button>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {v2Products.items.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white transition-shadow hover:soft-shadow-sm"
              >
                <div className="relative aspect-square overflow-hidden bg-cream-deep">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {product.badge ? (
                    <span className="absolute left-3 top-3 rounded-full bg-coral px-2.5 py-1 font-body text-[0.65rem] font-semibold text-white">
                      {product.badge}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-body text-xs text-ink-muted">{product.category}</p>
                  <h3 className="mt-1 font-display text-xl text-ink">{product.name}</h3>
                  <p className="mt-1 font-body text-xs font-medium text-green">
                    Best for: {product.bestFor}
                  </p>
                  <p className="mt-2 flex-1 font-body text-sm text-ink-muted">{product.blurb}</p>
                  <span className="mt-4 font-body text-sm font-semibold text-green">View product →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
