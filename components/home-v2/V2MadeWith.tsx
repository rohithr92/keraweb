import Image from "next/image";
import Link from "next/link";
import { v2MadeWith } from "@/lib/content-v2";

export function V2MadeWith() {
  return (
    <section className="bg-cream-deep py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{v2MadeWith.headline}</h2>
            <p className="mt-2 font-body text-base text-ink-muted">{v2MadeWith.subhead}</p>
          </div>
          <Link href="/products" className="font-body text-sm font-semibold text-green hover:underline">
            View all products →
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-5">
          {v2MadeWith.items.map((item) => (
            <li key={item.name} className="group overflow-hidden rounded-2xl bg-white soft-shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="font-display text-lg text-ink">{item.name}</p>
                <p className="font-body text-xs text-ink-muted">{item.product}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
