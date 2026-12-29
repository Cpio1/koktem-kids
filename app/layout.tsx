import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, siteUrl } from "@/data/site";
import { bootScript } from "@/lib/preferences.boot";
import { Providers } from "@/lib/i18n";
import "./globals.css";

/* Один файл на шрифт со всей кириллицей: казахские буквы не подменяются другим шрифтом. */
const shantell = localFont({ src: "../public/fonts/shantell-sans.woff2", weight: "600 800", variable: "--font-shantell", display: "swap" });
const nunito = localFont({ src: "../public/fonts/nunito.woff2", weight: "400 900", variable: "--font-nunito", display: "swap" });

const title = "«Көктем» бөбекжай балабақшасы | Космос ауылы";
const description = "Космос ауылындағы «Көктем» бөбекжай балабақшасы: 3 және 4 жастағы балаларға арналған екі топ, қазақ тілінде тәрбие мен оқыту, күніне 5 рет тамақтану.";
const images = siteUrl ? [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: "«Көктем» бөбекжай балабақшасы" }] : undefined;

/* <title> выводит Providers: он зависит от выбранного языка. */
export const metadata: Metadata = {
  description,
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: `${siteUrl}/` } }),
  openGraph: { title, description, type: "website", locale: "kk_KZ", siteName: site.name, ...(siteUrl && { url: `${siteUrl}/` }), images },
  twitter: { card: "summary_large_image", title, description, images },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light", themeColor: "#fffaee" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: site.officialName,
  address: site.address,
  telephone: site.phones.map((p) => p.label),
  sameAs: [site.instagramUrl],
  ...(siteUrl && { url: `${siteUrl}/` }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" className={`${shantell.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
