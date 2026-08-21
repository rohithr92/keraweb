"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { V2Header } from "@/components/home-v2/V2Header";
import { V3Header } from "@/components/home-v3/V3HeroTray";
import { V4Footer, V4Header } from "@/components/home-v4/V4Home";
import { V5Footer, V5Header } from "@/components/home-v5/V5Home";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isV2 = pathname === "/v2" || pathname.startsWith("/v2/");
  const isV3 = pathname === "/v3" || pathname.startsWith("/v3/");
  const isV4 = pathname === "/v4" || pathname.startsWith("/v4/");
  const isV5 = pathname === "/v5" || pathname.startsWith("/v5/");

  const header = isV5 ? (
    <V5Header />
  ) : isV4 ? (
    <V4Header />
  ) : isV3 ? (
    <V3Header />
  ) : isV2 ? (
    <V2Header />
  ) : (
    <SiteHeader />
  );

  const footer = isV5 ? (
    <V5Footer />
  ) : isV4 ? (
    <V4Footer />
  ) : isV3 ? (
    <V3Footer />
  ) : (
    <SiteFooter />
  );

  return (
    <>
      {header}
      <main
        className={`flex-1 ${isV3 ? "bg-[#f7f3eb]" : ""} ${isV4 ? "bg-[#0a0a0a]" : ""} ${
          isV5 ? "bg-white" : ""
        }`}
      >
        {children}
      </main>
      {footer}
    </>
  );
}

function V3Footer() {
  return (
    <footer className="border-t border-line bg-[#f7f3eb] text-green-deep">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-xl">KERA Foods</p>
        <div className="flex flex-wrap gap-5 font-body text-sm text-ink-muted">
          <Link href="/" className="hover:text-green">
            Classic home
          </Link>
          <Link href="/v2" className="hover:text-green">
            D2C home
          </Link>
          <Link href="/v4" className="hover:text-green">
            Restaurant
          </Link>
          <Link href="/v5" className="hover:text-green">
            Organic shop
          </Link>
          <Link href="/products" className="hover:text-green">
            Products
          </Link>
          <Link href="/contact" className="hover:text-green">
            Contact
          </Link>
        </div>
        <p className="font-body text-xs text-ink-muted/70">© {new Date().getFullYear()} KERA Foods</p>
      </div>
    </footer>
  );
}
