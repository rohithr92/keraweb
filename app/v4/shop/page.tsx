import type { Metadata } from "next";
import { V4ShopPage } from "@/components/home-v4/V4Shop";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse KERA Foods products in the dark restaurant shop layout.",
};

export default function V4ShopRoute() {
  return <V4ShopPage />;
}
