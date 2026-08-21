import type { Metadata } from "next";
import { V4Page } from "@/components/home-v4/V4Home";

export const metadata: Metadata = {
  title: "Home (Benoit)",
  description:
    "KERA Foods — dark luxury restaurant presentation inspired by fine-dining theme layouts.",
}

export default function HomeV4Page() {
  return <V4Page />;
}
