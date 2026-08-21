import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function StoryPage() {
  return (
    <ComingSoon
      title="Our Story"
      description="The founder story and Kerala → KERA → Europe journey will live here—using verified milestones only. Meanwhile, the homepage shares the first chapter."
    />
  );
}
