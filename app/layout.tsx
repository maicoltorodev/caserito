import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://el-caserito.vercel.app'),
  title: 'Caserito | Auténtica Comida Casera',
  description: 'Caserito - Sabor tradicional hecho en casa con amor. Desde 1993 deleitando paladares con la mejor sazón casera.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://el-caserito.vercel.app/',
    siteName: 'Caserito',
    title: 'Caserito | Auténtica Comida Casera desde 1993',
    description: 'Caserito - Sabor tradicional hecho en casa con amor. Desde 1993 deleitando paladares con la mejor sazón casera.',
    images: [
      {
        url: '/imagen-metadata.jpg',
        width: 1200,
        height: 630,
        alt: 'Caserito - Comida Casera desde 1993',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'El caserito | La mejor pasta artesanal',
    description: 'El caserito - Auténtica cocina con tacos artesanales, sabores vibrantes y un ambiente único.',
    images: ['/imagen-metadata.jpg'],
    creator: '@chavelacocina',
  },
  icons: {
    icon: [
      {
        url: '/images/logo.png',
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#4B2C20',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-center" richColors />
        <Analytics />
      </body>
    </html>
  )
}
