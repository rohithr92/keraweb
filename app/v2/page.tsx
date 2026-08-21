import type { Metadata } from "next";
import { V2B2b } from "@/components/home-v2/V2B2b";
import { V2Difference } from "@/components/home-v2/V2Difference";
import { V2Faq } from "@/components/home-v2/V2Faq";
import { V2Hero } from "@/components/home-v2/V2Hero";
import { V2Kitchen } from "@/components/home-v2/V2Kitchen";
import { V2MadeWith } from "@/components/home-v2/V2MadeWith";
import { V2Order } from "@/components/home-v2/V2Order";
import { V2Presence } from "@/components/home-v2/V2Presence";
import { V2Products } from "@/components/home-v2/V2Products";
import { V2PromoStrip } from "@/components/home-v2/V2PromoStrip";
import { V2RecipeWeek } from "@/components/home-v2/V2RecipeWeek";
import { V2Stories } from "@/components/home-v2/V2Stories";
import { V2WhereToBuy } from "@/components/home-v2/V2WhereToBuy";

export const metadata: Metadata = {
  title: "Home (D2C)",
  description:
    "Born in Kerala. Built for every kitchen. Authentic South Indian frozen foods for European homes and partners.",
};

export default function HomeV2Page() {
  return (
    <>
      <V2Hero />
      <V2WhereToBuy />
      <V2Kitchen />
      <V2PromoStrip />
      <V2RecipeWeek />
      <V2Presence />
      <V2B2b />
      <V2Stories />
      <V2Difference />
      <V2MadeWith />
      <V2Products />
      <V2Order />
      <V2Faq />
    </>
  );
}
