import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile, siteConfig, siteUrl } from "@/data/portfolio";

/** Lekton — a futuristic monospace, used site-wide for headings and body copy. */
const lekton = localFont({
  src: [
    { path: "./fonts/Lekton-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Lekton-Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Lekton-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-lekton-face",
  display: "swap",
  preload: true,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

/**
 * Audiowide (SIL Open Font License) — wide, rounded-square futuristic display
 * face used for every heading. Free stand-in for "Space Explorer" (Tokopress),
 * which needs a paid licence; drop its .woff2 in app/fonts and swap the path.
 */
const heading = localFont({
  src: [{ path: "./fonts/Audiowide-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-heading-face",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteConfig.title, template: `%s · ${profile.name}` },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name} — Portfolio`,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint: skips the loader on repeat visits in this tab
 * session, so returning visitors land on content immediately.
 */
const loaderGate = `try{if(sessionStorage.getItem('universe-visited')){document.documentElement.classList.add('skip-loader')}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lekton.variable} ${heading.variable}`} suppressHydrationWarning>
      <body className="min-h-svh font-sans text-white">
        <script dangerouslySetInnerHTML={{ __html: loaderGate }} />
        {children}
      </body>
    </html>
  );
}
