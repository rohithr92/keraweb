import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { featuredProducts, featuredSection } from "@/lib/content";

export function FeaturedProducts() {
  const featured = featuredProducts.find((p) => p.featured) ?? featuredProducts[0];
  const rest = featuredProducts.filter((p) => p.slug !== featured.slug);

  return (
    <section className="bg-cream-deep py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl text-ink md:text-4xl">{featuredSection.headline}</h2>
          <p className="mt-3 font-body text-base text-ink-muted">{featuredSection.intro}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Link
            href={`/products/${featured.slug}`}
            className="group relative overflow-hidden rounded-[2rem] soft-shadow lg:col-span-7 lg:min-h-[28rem]"
          >
            <div className="relative aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src={featured.image}
                alt={featured.name}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
              <p className="font-body text-xs uppercase tracking-[0.16em] text-gold-soft">Featured</p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl">{featured.name}</h3>
              <p className="mt-2 max-w-md font-body text-sm text-white/80 md:text-base">
                {featured.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 font-body text-sm font-semibold">
                View product
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {rest.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex h-full gap-4 overflow-hidden rounded-[1.5rem] bg-white p-3 soft-shadow-sm transition-transform hover:-translate-y-0.5 sm:flex-col sm:p-0 lg:flex-row lg:p-3"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1.1rem] sm:aspect-[16/10] sm:h-auto sm:w-full lg:h-28 lg:w-28 lg:aspect-auto">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center py-1 sm:p-4 lg:py-1 lg:pr-2">
                    <h3 className="font-display text-xl text-ink">{product.name}</h3>
                    <p className="mt-1 font-body text-sm text-ink-muted line-clamp-2">
                      {product.description}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 font-body text-sm font-semibold text-green">
                      View
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
