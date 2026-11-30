import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'
import './globals.css'
import { CartProvider } from '@/components/cart/CartProvider'
import { FlyToCartProvider } from '@/components/cart/FlyToCartProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Cojines Marie - Almohadas Decorativas Artesanales',
    template: '%s | Cojines Marie'
  },
  description: 'Descubre nuestra colección de cojines decorativos artesanales. Servilletas de lino, cojines de uso diario, infantiles personalizados y más. Envíos a toda España.',
  keywords: ['cojines decorativos', 'almohadas', 'servilletas lino', 'decoración hogar', 'artesanal', 'personalizado'],
  authors: [{ name: 'Cojines Marie' }],
  creator: 'Cojines Marie',
  publisher: 'Cojines Marie',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mariedecoracion.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    title: 'Cojines Marie - Almohadas Decorativas Artesanales',
    description: 'Descubre nuestra colección de cojines decorativos artesanales. Servilletas de lino, cojines de uso diario, infantiles personalizados y más.',
    siteName: 'Cojines Marie',
    images: [
      {
        url: '/images/heroback.webp',
        width: 800,
        height: 800,
        alt: 'Cojines Marie - Almohadas Decorativas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cojines Marie - Almohadas Decorativas Artesanales',
    description: 'Descubre nuestra colección de cojines decorativos artesanales.',
    images: ['/images/heroback.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mariedecoracion.com'

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Cojines Marie',
  url: baseUrl,
  logo: `${baseUrl}/images/marielogo.webp`,
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Cojines Marie',
  url: baseUrl,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X1GZF22LSF"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-X1GZF22LSF');
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-linen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <CartProvider>
          <FlyToCartProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </FlyToCartProvider>
        </CartProvider>
        <SpeedInsights />
      </body>
    </html>
  )
}