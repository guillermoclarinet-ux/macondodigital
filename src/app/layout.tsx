import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { fraunces, outfit, caveat } from "@/lib/fonts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Icon } from "@/components/Icon";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} · Vitrina e itinerario cultural del Magdalena`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "cultura Magdalena",
    "gestores culturales",
    "artesanos Magdalena",
    "Macondo",
    "Aracataca",
    "Gabriel García Márquez",
    "turismo cultural",
    "economía creativa",
  ],
  authors: [{ name: "Macondo Digital" }],
  creator: "Macondo Digital",
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: SITE_NAME,
    title: `${SITE_NAME} · Cultura viva del Magdalena`,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Macondo Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · Cultura viva del Magdalena`,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0E3B2C",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Departamento del Magdalena, Colombia",
  },
  funder: {
    "@type": "GovernmentOrganization",
    name: "Gobernación del Magdalena · Programa Macondo Cultural 2026",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${fraunces.variable} ${outfit.variable} ${caveat.variable}`}>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {!isSupabaseConfigured && (
          <div className="bg-sun text-ink">
            <div className="container-page flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2 text-center text-xs font-semibold">
              <Icon name="alert" size={15} />
              <span>Vista de demostración con 30 perfiles de ejemplo claramente marcados.</span>
              <Link href="/acerca#modo-demostracion" className="underline decoration-ink/40 underline-offset-2 hover:decoration-ink">
                Más información
              </Link>
            </div>
          </div>
        )}
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
