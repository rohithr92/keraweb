"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  function prev() {
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  }

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
          Voices
        </p>
        <div className="mt-10 rounded-[2rem] bg-white px-6 py-12 soft-shadow-sm md:px-12">
          <p className="font-display text-2xl leading-snug text-ink md:text-3xl">
            “{item.quote}”
          </p>
          <p className="mt-8 font-body text-sm font-semibold text-green">{item.name}</p>
          <p className="mt-1 font-body text-sm text-ink-muted">{item.location}</p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-green transition-colors hover:border-green hover:bg-white"
            aria-label="Previous testimonial"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => setIndex(i)}
                className={`h-2 w-2 rounded-full transition-colors ${i === index ? "bg-green" : "bg-line"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-green transition-colors hover:border-green hover:bg-white"
            aria-label="Next testimonial"
          >
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
