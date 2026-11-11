import type { Metadata } from "next";
import "./globals.css";
import DeferredFont from "@/components/deferred-font";
export const metadata: Metadata = {
  title: "K’antati Solar | Energía solar para tu hogar en Cochabamba",
  description:
    "Equipos fotovoltaicos, evaluación e instalación residencial en Cochabamba. Descubre cómo llevar energía solar a tu casa.",
  openGraph: {
    title: "K’antati Solar · El sol, en tu casa",
    description: "Soluciones solares residenciales en Cochabamba.",
    locale: "es_BO",
    type: "website",
  },
  robots: { index: true, follow: true },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-BO">
      <head>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet="/posters/stage-9-mobile.avif 780w, /posters/stage-9.avif 1200w"
          imageSizes="(max-width:767px) 100vw,55vw"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/fraunces-latin-opsz-normal.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/instrument-sans-latin-wght-normal.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <DeferredFont />
        {children}
      </body>
    </html>
  );
}
