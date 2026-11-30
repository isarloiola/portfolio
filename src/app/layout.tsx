import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { ReadingProgress } from "@/components/layout/ReadingProgress";
import { getConfiguredChannels } from "@/data/contact";
import { profileData } from "@/data/profile";
import { withBasePath } from "@/lib/paths";
import { SITE_URL } from "@/lib/site-config";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profileData.name} — ${profileData.role}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.heroDescription,
  keywords: [
    "Isar Loiola",
    "Desenvolvedor de Sistemas",
    "Soluções Tecnológicas",
    "Engenharia de Software",
    "Automação de Processos",
    "Análise e Desenvolvimento de Sistemas",
    "Portfólio Profissional",
  ],
  authors: [{ name: profileData.name }],
  creator: profileData.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: `${profileData.name} — Portfólio`,
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.positioning,
    images: [
      {
        url: withBasePath("/images/og-cover.svg"),
        width: 1200,
        height: 630,
        alt: `${profileData.name} — ${profileData.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.positioning,
    images: [withBasePath("/images/og-cover.svg")],
  },
  icons: {
    icon: [{ url: withBasePath("/icons/icon.svg"), type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const sameAs = getConfiguredChannels()
    .filter((ch) => (ch.id === "github" || ch.id === "website" || ch.id === "linkedin") && ch.href)
    .map((ch) => ch.href as string);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profileData.name,
        jobTitle: profileData.role,
        description: profileData.positioning,
        url: SITE_URL,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        name: `${profileData.name} — Portfólio Profissional`,
        url: SITE_URL,
        inLanguage: "pt-BR",
      },
    ],
  };

  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-foreground antialiased">
        <Providers>
          <a href="#conteudo-principal" className="skip-link">
            Pular para o conteúdo principal
          </a>
          <ReadingProgress />
          <Header />
          <main id="conteudo-principal" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
        </Providers>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
