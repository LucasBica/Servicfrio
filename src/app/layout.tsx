import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Servicfrio',
  description: 'Servicio tecnico de refrigeracion comercial en Argentina',
  icons: {
    icon: [{ url: '/isotipo_512.png', sizes: '512x512', type: 'image/png' }],
    apple: [{ url: '/isotipo_512.png', sizes: '512x512', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  )
}
