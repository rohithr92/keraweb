import type { Metadata } from "next";
import { V5Page } from "@/components/home-v5/V5Home";

export const metadata: Metadata = {
  title: "Home (Organic Shop)",
  description:
    "KERA Foods — organic-shop inspired layout for authentic Kerala frozen foods across Europe.",
};

export default function HomeV5Page() {
  return <V5Page />;
}
