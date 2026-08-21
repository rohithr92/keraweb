import Image from "next/image";
import { site } from "@/lib/content";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className = "", priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/logo-light.png"
      alt={site.name}
      width={250}
      height={45}
      priority={priority}
      className={`h-8 w-auto md:h-9 ${className}`.trim()}
    />
  );
}
