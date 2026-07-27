import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./reflection-story.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://riseonelimit.github.io/portfolio_2026";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anand Sarolkar | 2026",
    template: "%s | Anand Sarolkar",
  },
  description:
    "An interactive journey through Anand Sarolkar's work, travel, anime, music, and everything in between.",
  keywords: [
    "Anand Sarolkar",
    "Full Stack Product Engineer",
    "Full-stack developer",
    "React developer",
    "Next.js",
    "Portfolio",
    "India",
  ],
  authors: [{ name: "Anand Sarolkar" }],
  creator: "Anand Sarolkar",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Anand Sarolkar | 2026",
    description:
      "A developer, a traveller, an anime fan, and a listener in one continuous interactive journey.",
    siteName: "Anand Sarolkar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anand Sarolkar | 2026",
    description:
      "A developer, a traveller, an anime fan, and a listener in one continuous interactive journey.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05070a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
