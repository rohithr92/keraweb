import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Our Products",
};

export default function ProductsPage() {
  return (
    <ComingSoon
      title="Our Products"
      description="The full KERA catalogue—with categories, preparation details and verified product information—is next. Until then, explore Signatures on the homepage or talk to us about partnership."
    />
  );
}
