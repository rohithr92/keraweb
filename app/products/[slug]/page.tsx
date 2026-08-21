import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const label = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  return { title: label };
}

export default async function ProductOrCategoryPage({ params }: Props) {
  const { slug } = await params;
  const label = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return (
    <ComingSoon
      title={label}
      description="This product or category page is being built with premium visuals and practical food information—ingredients, allergens, preparation and storage—without unverified claims."
    />
  );
}
