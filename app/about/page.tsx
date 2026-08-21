import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <ComingSoon
      title="About KERA Foods"
      description="A fuller about page is on the way. For now, explore our story on the homepage or browse products."
    />
  );
}
