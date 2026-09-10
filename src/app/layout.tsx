import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Servicfrio | Servicio técnico de cámaras frigoríficas",
  description:
    "Reparación de urgencia de cámaras frigoríficas y de congelado en Hurlingham y alrededores. Chillers, racks y freezers a glicol para gastronomía e industria.",
  icons: {
    icon: [{ url: "/isotipo_512.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/isotipo_512.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    title: "Servicfrio | Servicio técnico de cámaras frigoríficas",
    description:
      "Reparación de urgencia de cámaras frigoríficas y de congelado en Hurlingham y alrededores. Chillers, racks y freezers a glicol para gastronomía e industria.",
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: "/2.png",
        width: 910,
        height: 768,
        alt: "Técnico de Servicfrio trabajando en un equipo de refrigeración",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicfrio | Servicio técnico de cámaras frigoríficas",
    description: "Reparación de urgencia de cámaras frigoríficas y de congelado en Hurlingham y alrededores.",
    images: ["/2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
