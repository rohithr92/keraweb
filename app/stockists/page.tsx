import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Find a Stockist",
};

export default function StockistsPage() {
  return (
    <ComingSoon
      title="Find KERA Near You"
      description="A stockist finder (country, city, postcode) is coming. Until retailer data is verified, we will not show fictional locations."
    />
  );
}
