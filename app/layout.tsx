import type { Metadata } from "next";
import { Fraunces, Great_Vibes, Manrope } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KERA Foods — Authentic Kerala Flavours, Made with Love",
    template: "%s · KERA Foods",
  },
  description:
    "KERA Foods brings traditional Kerala recipes to your kitchen—quality ingredients, careful preparation, and the comforting taste of home.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-body">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
