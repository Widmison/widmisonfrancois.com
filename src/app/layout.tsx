import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { buildJsonLd, hero, siteConfig } from "@/data/portfolio";
import { ContactProvider } from "@/components/providers/ContactProvider";
import { ContactDrawer } from "@/components/ContactDrawer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = `${siteConfig.name} | Full-Stack Software Engineer, AI Media & Telecom`;
const description = hero.subheadline;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: "Royol Technology",
  keywords: [
    "Widmison Francois",
    "Widmison",
    "Royol Technology",
    "Full-Stack Software Engineer",
    "Next.js developer",
    "AI filmmaker",
    "fiber optic technician",
    "Port St Lucie",
    "South Florida",
    "Mex509",
    "Vwa voice cloning",
  ],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "profile",
    url: siteConfig.url,
    title,
    description,
    siteName: siteConfig.name,
    locale: "en_US",
    firstName: "Widmison",
    lastName: "Francois",
    username: "Widmison",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@royoltechnology",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#070A12",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = buildJsonLd();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[color:var(--bg)] text-[color:var(--fg)]">
        <ContactProvider>
          {children}
          <ContactDrawer />
        </ContactProvider>
      </body>
    </html>
  );
}
