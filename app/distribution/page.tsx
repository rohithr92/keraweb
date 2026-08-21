import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Distribution",
};

export default function DistributionPage() {
  return (
    <ComingSoon
      title="Distribution"
      description="Verified markets, partners and retail presence will appear here once confirmed. We never invent countries, logos or statistics."
    />
  );
}
