import { Icon } from "@/components/icons";
import { whyChoose } from "@/lib/content";

export function WhyChooseSection() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-center font-display text-3xl text-ink md:text-4xl">{whyChoose.headline}</h2>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.items.map((item) => (
            <li
              key={item.title}
              className="rounded-[1.75rem] bg-white p-7 soft-shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-deep text-green">
                <Icon name={item.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl text-ink">{item.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
