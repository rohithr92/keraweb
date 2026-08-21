"use client";

import { useState } from "react";
import { v2Faq } from "@/lib/content-v2";

export function V2Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="text-center font-body text-xs font-semibold uppercase tracking-[0.18em] text-earth">
          Common questions
        </p>
        <h2 className="mt-2 text-center font-display text-3xl text-ink md:text-4xl">
          {v2Faq.headline}
        </h2>
        <ul className="mt-10 space-y-3">
          {v2Faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="overflow-hidden rounded-2xl border border-line bg-white">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="font-body text-sm font-semibold text-ink md:text-base">{item.q}</span>
                  <span className="font-display text-xl text-green" aria-hidden>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <p className="border-t border-line px-5 py-4 font-body text-sm leading-relaxed text-ink-muted">
                    {item.a}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
