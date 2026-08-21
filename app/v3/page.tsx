import type { Metadata } from "next";
import { V3HeroTray } from "@/components/home-v3/V3HeroTray";
import { V3Sections } from "@/components/home-v3/V3Sections";

export const metadata: Metadata = {
  title: "Home (Lifestyle)",
  description:
    "Taste Kerala. Taste Home. Taste KERA. Authentic South Indian frozen foods for modern European kitchens.",
};

export default function HomeV3Page() {
  return (
    <>
      <V3HeroTray />
      <V3Sections />
    </>
  );
}
