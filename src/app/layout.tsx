import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Servicfrio | Servicio técnico de cámaras frigoríficas",
  description:
    "Reparación de urgencia de cámaras frigoríficas y de congelado en Hurlingham y alrededores. Chillers, racks y freezers a glicol para gastronomía e industria.",
  icons: {
    icon: [{ url: "/isotipo_512.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/isotipo_512.png", sizes: "512x512", type: "image/png" }],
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
