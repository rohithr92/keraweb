import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { categories, categoriesSection } from "@/lib/content";

export function CategorySection() {
  return (
    <section className="bg-cream-deep py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl text-ink md:text-4xl lg:text-5xl">
            {categoriesSection.headline}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-ink-muted">
            {categoriesSection.intro}
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/products/${category.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white soft-shadow-sm transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl text-ink">{category.name}</h3>
                  <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-ink-muted">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-body text-sm font-semibold text-green">
                    Explore
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
