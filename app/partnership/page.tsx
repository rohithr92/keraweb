import type { Metadata } from "next";
import { inquiryCopy } from "@/lib/content";
import { WholesaleInquiryForm } from "@/components/WholesaleInquiryForm";

export const metadata: Metadata = {
  title: "Partnership",
};

export default function PartnershipPage() {
  return (
    <section className="bg-cream pt-16 pb-20 md:pt-20 md:pb-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
            Partnership
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink md:text-5xl">{inquiryCopy.title}</h1>
          <p className="mt-4 font-body text-base leading-relaxed text-ink-muted md:text-lg">
            {inquiryCopy.body}
          </p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 soft-shadow-sm md:p-8">
          <WholesaleInquiryForm />
        </div>
      </div>
    </section>
  );
}
