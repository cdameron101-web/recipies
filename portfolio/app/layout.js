import { Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://christopherdameron.dev";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | AI & Full-Stack Developer`,
    template: `%s | ${site.name}`,
  },
  description:
    "Portfolio of Christopher Dameron — AI developer, database engineer, and full-stack developer. Quiet professional, clean code, GitHub projects.",
  keywords: [
    "Christopher Dameron",
    "AI developer",
    "database engineer",
    "full-stack developer",
    "Python",
    "SQL",
    "GitHub",
  ],
  authors: [{ name: site.name, email: site.email }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | AI & Full-Stack Developer`,
    description:
      "AI developer, database engineer, and full-stack developer. View GitHub projects and get in touch.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | AI & Full-Stack Developer`,
    description:
      "AI developer, database engineer, and full-stack developer. View GitHub projects and get in touch.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  email: site.email,
  telephone: site.phone,
  url: siteUrl,
  sameAs: [site.github.url],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
