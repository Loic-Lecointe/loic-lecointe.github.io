import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profileConfig } from "@/config/profile";
import { siteConfig } from "@/config/site";

import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121a2a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "développeur full stack",
    "développeur front-end",
    "Next.js",
    "React",
    "TypeScript",
    "C#",
    ".NET",
    "WPF",
    "Dunkerque",
    "Loon-Plage",
    "Lille",
    "CDI",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  referrer: "origin-when-cross-origin",
  formatDetection: { address: false, email: false, telephone: false },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: profileConfig.role,
  url: siteConfig.url,
  image: `${siteConfig.url}/loic-lecointe.jpg`,
  email: `mailto:${profileConfig.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Loon-Plage",
    postalCode: "59279",
    addressRegion: "Hauts-de-France",
    addressCountry: "FR",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Université de Lille" },
  knowsAbout: ["Next.js", "React", "TypeScript", "C#", ".NET", "WPF", "SQL"],
  sameAs: [profileConfig.githubUrl, profileConfig.linkedinUrl],
};

// Runs before the first paint: the visitor's choice, or else the system theme.
const themeScript = `(function () {
  var system = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (error) {}
    document.documentElement.dataset.theme =
      saved === "dark" || saved === "light" ? saved : system.matches ? "dark" : "light";
  }
  apply();
  system.addEventListener("change", apply);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Theme variables resolve on :root, so the font variables must live there.
    <html
      lang="fr"
      className={`${plexSans.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-svh flex-col bg-background font-sans text-[1.0625rem] leading-7 text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-card transition-transform focus:translate-y-0"
        >
          Aller au contenu principal
        </a>

        <SiteHeader />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}
