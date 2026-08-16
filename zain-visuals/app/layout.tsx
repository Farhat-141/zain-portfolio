import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

// next/font auto-optimizes and self-hosts Google Fonts — no layout shift,
// no external request at runtime, unlike a plain <link> tag.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// This is Next's built-in metadata API — it renders the right <title>,
// <meta description>, and Open Graph tags automatically. Good for local SEO.
export const metadata: Metadata = {
  title: "Zain Visuals — Photographer & Filmmaker",
  description:
    "Zain Visuals is a photography and film studio specialising in fashion editorials, portrait sessions, weddings and brand campaigns.",
  openGraph: {
    title: "Zain Visuals — Photographer & Filmmaker",
    description:
      "Fashion editorials, portrait sessions, weddings and brand film — directed with style and purpose.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
